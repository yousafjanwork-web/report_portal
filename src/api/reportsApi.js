import axios from "axios";

// Update the base to the root if your endpoints already include "/reports"
const BASE = "http://he.zaheen.com.pk/dashboardapis";

// 1. Subscription Report
export function getSubscriptionReport(startDate, endDate) {
  return axios.get(`${BASE}/reports/subscription-report`, {
    // Added /reports/
    params: {
      startDate: startDate + " 00:00:00",
      endDate: endDate + " 23:59:59",
    },
  });
}

// 2. Subscriber Details
export function getSubscriberDetails(msisdn) {
  // Corrected path to /reports/subscriber as per your API docs
  return axios.get(`${BASE}/reports/subscriber`, {
    params: { msisdn },
  });
}

// 3. Transaction Report
export function getTransactionReport(msisdn) {
  // Corrected path to /reports/transaction as per your API docs
  return axios.get(`${BASE}/reports/transaction`, {
    params: { msisdn },
  });
}

// 4. Revenue Report
export function getRevenueReport(startDate, endDate) {
  return axios.get(`${BASE}/reports/revenue`, {
    // Added /reports/
    params: {
      startDate: startDate + " 00:00:00",
      endDate: endDate + " 23:59:59",
    },
  });
}

// 5. Subscription Method Report
export function getSubscriptionMethodReport(startDate, endDate) {
  return axios.get(`${BASE}/reports/subscription-method`, {
    // Added /reports/
    params: {
      startDate: startDate + " 00:00:00",
      endDate: endDate + " 23:59:59",
    },
  });
}
// 6. Unsubscribe Action
export function postUnsubscribe(msisdn) {
  // Using POST because this is an action that modifies data
  return axios.post(`${BASE}/reports/unsubscribe`, { msisdn });
}
