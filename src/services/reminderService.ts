import { referralService, ReferralItem } from './referralService';
import { smsService } from './smsService';

export interface EscalationTicket {
  ticketId: string;
  referralId: string;
  patientName: string;
  urgency: string;
  overdueHours: number;
  escalatedTo: string;
  actionTakenEn: string;
  timestamp: string;
  status: 'OPEN' | 'RESOLVED';
}

class ReminderService {
  private escalationTickets: EscalationTicket[] = [];

  constructor() {
    this.loadTickets();
  }

  private loadTickets() {
    try {
      const stored = localStorage.getItem('hw_escalation_tickets_v1');
      if (stored) {
        this.escalationTickets = JSON.parse(stored);
      }
    } catch {
      this.escalationTickets = [];
    }
  }

  private saveTickets() {
    try {
      localStorage.setItem('hw_escalation_tickets_v1', JSON.stringify(this.escalationTickets));
    } catch {
      // storage fallback
    }
  }

  public runAutoReminders(): { dispatched: number; overdueCount: number } {
    const all = referralService.getAllReferrals();
    let dispatched = 0;
    let overdueCount = 0;

    all.forEach((ref) => {
      if (ref.isOverdue && ref.stage !== 'COMPLETED' && ref.stage !== 'CANCELLED') {
        overdueCount++;
        const recentReminder = ref.reminders.find(r => r.recipient === 'ASHA');
        if (!recentReminder) {
          referralService.triggerReminder(
            ref.id,
            'ASHA',
            `URGENT ALERT: Referral for ${ref.patientNameEn} is overdue by ${ref.overdueHours || 1} hours. Please follow up immediately.`
          );
          if (ref.ashaPhone) {
            smsService.sendAshaAlert(
              ref.ashaPhone,
              ref.ashaName || 'ASHA Worker',
              ref.patientNameEn,
              ref.id,
              ref.urgency,
              'en'
            );
          }
          dispatched++;
        }
      }
    });

    return { dispatched, overdueCount };
  }

  public escalateToDho(referral: ReferralItem, notes: string = ''): EscalationTicket {
    const ticket: EscalationTicket = {
      ticketId: `ESC-HW-${Date.now().toString().slice(-6)}`,
      referralId: referral.id,
      patientName: referral.patientNameEn,
      urgency: referral.urgency,
      overdueHours: referral.overdueHours || 1,
      escalatedTo: 'Regional Health Administrator (HealthWay Admin Desk)',
      actionTakenEn: notes || 'Emergency escalation logged to HealthWay Admin Desk for immediate intervention.',
      timestamp: new Date().toLocaleTimeString(),
      status: 'OPEN',
    };

    this.escalationTickets.unshift(ticket);
    this.saveTickets();

    referralService.triggerReminder(
      referral.id,
      'HOSPITAL',
      `Regional Command Escalation (Ticket: ${ticket.ticketId}): Priority intake requested by HealthWay Admin Desk.`
    );

    return ticket;
  }

  public getEscalationTickets(): EscalationTicket[] {
    return [...this.escalationTickets];
  }
}

export const reminderService = new ReminderService();
