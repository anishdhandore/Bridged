import { base44 } from './base44Client';

export const createStripeCheckout = async (params) => {
  return await base44.functions.invoke('createStripeCheckout', params);
};

export const stripeWebhook = async (params) => {
  return await base44.functions.invoke('stripeWebhook', params);
};

export const sendScheduledNewsletters = async (params) => {
  return await base44.functions.invoke('sendScheduledNewsletters', params);
};

export const createAdminUser = async (params) => {
  return await base44.functions.invoke('createAdminUser', params);
};

