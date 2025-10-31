export { sendBridgedEmail } from '@/components/emailUtils';

export function createPageUrl(pageName: string) {
    return '/' + pageName.toLowerCase().replace(/ /g, '-');
}