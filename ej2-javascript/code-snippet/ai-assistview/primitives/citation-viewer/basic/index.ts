import { CitationViewerPrimitive } from '@syncfusion/ej2-interactive-chat';

let sources: any[] = [
    {
        id: 'handbook', index: 1, title: 'Employee handbook', siteName: 'Contoso HR',
        url: 'https://docs.contoso.com/hr/handbook.pdf', page: 14, section: 'Returns',
        quote: 'Store credit is issued for opened items.', score: 0.92
    },
    {
        id: 'faq', index: 2, title: 'Returns policy FAQ', siteName: 'Contoso Support',
        url: 'https://support.contoso.com/returns-faq', section: 'Refunds',
        quote: 'Opened items are refunded as store credit.', score: 0.81
    }
];

let answer: HTMLElement = document.getElementById('placeholder');
answer.textContent = 'Returns are accepted within 30 days of purchase. Opened items receive store credit [1][2].';
CitationViewerPrimitive.attach(answer, sources, { showMetadata: false });
