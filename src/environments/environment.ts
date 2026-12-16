/**
 * Contact form configuration. None of these values are secrets:
 * Formspree form IDs and Web3Forms public access keys are meant to live in client code.
 * Do NOT put private API keys here.
 *
 * TODO(you): create a form at https://formspree.io (or https://web3forms.com),
 * then fill in ONE of the two options below.
 */
export const environment = {
  contact: {
    provider: 'formspree' as 'formspree' | 'web3forms',
    /** e.g. 'xyzabcde' from https://formspree.io/f/xyzabcde */
    formspreeId: '',
    /** Public access key from web3forms.com */
    web3formsKey: '',
  },
};
