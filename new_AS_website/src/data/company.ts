// The legal company behind the Autoflow Solutions brand.
// Must match the Meta business portfolio exactly: Meta reviewers check the site for it.
// Never add the address here, it is a home address.
export const BRAND_NAME = 'Autoflow Solutions';
export const LEGAL_NAME = 'Saro Ventures Sdn Bhd';

// SSM company registration number. The line renders without it while this is empty.
export const REGISTRATION_NUMBER = '';

export const legalEntityLine = (isMalay = false): string => {
    const label = isMalay ? 'No. Pendaftaran' : 'Registration No.';
    const registration = REGISTRATION_NUMBER ? ` (${label} ${REGISTRATION_NUMBER})` : '';
    return isMalay
        ? `${BRAND_NAME} ialah jenama ${LEGAL_NAME}${registration}, Malaysia.`
        : `${BRAND_NAME} is a trading name of ${LEGAL_NAME}${registration}, Malaysia.`;
};
