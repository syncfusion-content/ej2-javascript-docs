import { ApprovalCardPrimitive } from '@syncfusion/ej2-interactive-chat';

let card: ApprovalCardPrimitive = new ApprovalCardPrimitive({
    title: 'Send email',
    subtitle: 'Support agent',
    risk: 'Medium',
    approveText: 'Send',
    reason: 'The customer asked for a refund confirmation.',
    affectedItems: [{ id: 'ana', label: 'ana@contoso.com', description: 'Recipient' }],
    args: { to: 'ana@contoso.com', subject: 'Your refund', body: 'Your refund of $42.00 was issued today.' },
    preview: { type: 'Fields', fields: [{ label: 'To', key: 'to' }, { label: 'Subject', key: 'subject' }], bodyKey: 'body' },
    decision: (args: any): void => {
        card.setProperties({
            state: args.decision === 'Reject' ? 'Rejected' : 'Approved',
            resolution: { decision: args.decision, by: 'Ana Trujillo', at: Date.now(), reason: args.reason }
        });
    }
});

card.appendTo('#placeholder');
