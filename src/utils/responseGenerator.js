// responseGenerator.js - AI-powered response generation logic

import knowledgeBase, { getAllKeywords } from '../components/KnowledgeBase';
import mockAPIs from '../api/mockAPIs';

/**
 * Main response generator
 * Analyzes user input and generates appropriate response
 */
export const generateResponse = async (userMessage, conversationHistory = []) => {
  const lowerMsg = userMessage.toLowerCase().trim();
  
  // Check for action-based queries first (higher priority)
  const actionResponse = await handleActionQueries(lowerMsg);
  if (actionResponse) return actionResponse;
  
  // Check for information queries from knowledge base
  const infoResponse = await handleInformationQueries(lowerMsg);
  if (infoResponse) return infoResponse;
  
  // Default response if no match found
  return getDefaultResponse();
};

/**
 * Handle action-based queries that require API calls
 */
const handleActionQueries = async (message) => {
  // Balance/Account Summary
  if (matchesKeywords(message, ['balance', 'outstanding', 'credit limit', 'available credit', 'how much', 'account summary'])) {
    const result = await mockAPIs.checkBalance();
    return {
      type: 'action',
      action: 'check_balance',
      content: formatBalanceResponse(result.data)
    };
  }
  
  // Block Card
  if (matchesKeywords(message, ['block card', 'lost card', 'stolen card', 'lost my card', 'card stolen', 'freeze card'])) {
    const result = await mockAPIs.blockCard();
    return {
      type: 'action',
      action: 'block_card',
      content: `🚨 ${result.message}\n\n📋 Reference ID: ${result.referenceId}\n📦 Replacement ETA: ${result.replacementCardETA}\n\n✅ Your account is secure. The replacement card will have a new number and will be dispatched to your registered address.`
    };
  }
  
  // Recent Transactions
  if (matchesKeywords(message, ['recent transaction', 'last transaction', 'transaction history', 'show transactions', 'my purchases', 'spending'])) {
    const result = await mockAPIs.getRecentTransactions();
    return {
      type: 'action',
      action: 'recent_transactions',
      content: formatTransactionsResponse(result)
    };
  }
  
  // Convert to EMI
  if (matchesKeywords(message, ['convert to emi', 'emi conversion', 'installment', 'convert purchase', 'easy payment'])) {
    const amount = extractAmount(message) || 5999;
    const tenure = extractTenure(message) || 6;
    const result = await mockAPIs.convertToEMI(amount, tenure);
    return {
      type: 'action',
      action: 'convert_emi',
      content: formatEMIResponse(result)
    };
  }
  
  // Raise Dispute
  if (matchesKeywords(message, ['dispute', 'wrong charge', 'incorrect transaction', 'fraudulent', 'unauthorized', 'not my transaction'])) {
    const result = await mockAPIs.raiseDispute('TXN001', extractDisputeReason(message));
    return {
      type: 'action',
      action: 'raise_dispute',
      content: formatDisputeResponse(result)
    };
  }
  
  // Make Payment
  if (matchesKeywords(message, ['make payment', 'pay bill', 'pay now', 'clear dues', 'pay outstanding'])) {
    const amount = extractAmount(message) || 1000;
    const result = await mockAPIs.makePayment(amount);
    if (result.success) {
      return {
        type: 'action',
        action: 'make_payment',
        content: formatPaymentResponse(result)
      };
    } else {
      return {
        type: 'action',
        action: 'payment_failed',
        content: `❌ ${result.message}\n\nPlease try again or use an alternate payment method.\n\n💡 Available methods: UPI, Net Banking, Debit Card, NEFT/RTGS`
      };
    }
  }
  
  // Setup Autopay
  if (matchesKeywords(message, ['setup autopay', 'enable autopay', 'auto payment', 'automatic payment', 'standing instruction'])) {
    const result = await mockAPIs.setupAutopay('123456789012', 'TOTAL');
    return {
      type: 'action',
      action: 'setup_autopay',
      content: formatAutopayResponse(result)
    };
  }
  
  // Reward Points
  if (matchesKeywords(message, ['reward points', 'points balance', 'my rewards', 'redeem points', 'cashback'])) {
    const result = await mockAPIs.getRewardPoints();
    return {
      type: 'action',
      action: 'reward_points',
      content: formatRewardsResponse(result.rewards)
    };
  }
  
  // Download Statement
  if (matchesKeywords(message, ['download statement', 'view statement', 'get statement', 'bill download', 'monthly statement'])) {
    const month = extractMonth(message) || new Date().toISOString().slice(0, 7);
    const result = await mockAPIs.downloadStatement(month);
    return {
      type: 'action',
      action: 'download_statement',
      content: formatStatementResponse(result.statement)
    };
  }
  
  // International Transactions
  if (matchesKeywords(message, ['enable international', 'disable international', 'international transaction', 'foreign transaction', 'travel abroad'])) {
    const enable = !message.includes('disable') && !message.includes('turn off');
    const result = await mockAPIs.toggleInternationalTransactions(enable);
    return {
      type: 'action',
      action: 'toggle_international',
      content: formatInternationalResponse(result)
    };
  }
  
  // Request Replacement
  if (matchesKeywords(message, ['replacement card', 'new card', 'damaged card', 'card not working'])) {
    const reason = message.includes('damaged') ? 'Damaged' : 'Lost';
    const result = await mockAPIs.requestReplacement(reason);
    return {
      type: 'action',
      action: 'request_replacement',
      content: formatReplacementResponse(result)
    };
  }
  
  return null;
};

/**
 * Handle information queries from knowledge base
 */
const handleInformationQueries = async (message) => {
  const keywords = getAllKeywords();
  
  // Search through all knowledge base entries
  for (const entry of keywords) {
    if (matchesKeywords(message, entry.keywords)) {
      return {
        type: 'info',
        category: entry.category,
        topic: entry.topic,
        content: entry.answer
      };
    }
  }
  
  // Category-specific fallback responses
  if (matchesKeywords(message, ['activation', 'activate', 'new card'])) {
    return {
      type: 'info',
      category: 'account',
      content: knowledgeBase.account.activation.answer
    };
  }
  
  if (matchesKeywords(message, ['delivery', 'card status', 'dispatch'])) {
    return {
      type: 'info',
      category: 'delivery',
      content: knowledgeBase.delivery.status.answer
    };
  }
  
  if (matchesKeywords(message, ['emi', 'installment']) && !message.includes('convert')) {
    return {
      type: 'info',
      category: 'transactions',
      content: knowledgeBase.transactions.emi_conversion.answer
    };
  }
  
  if (matchesKeywords(message, ['bill', 'statement', 'billing cycle'])) {
    return {
      type: 'info',
      category: 'billing',
      content: knowledgeBase.billing.billing_cycle.answer
    };
  }
  
  if (matchesKeywords(message, ['payment', 'pay', 'repayment method'])) {
    return {
      type: 'info',
      category: 'repayment',
      content: knowledgeBase.repayment.payment_methods.answer
    };
  }
  
  if (matchesKeywords(message, ['overdue', 'late payment', 'missed payment'])) {
    return {
      type: 'info',
      category: 'collections',
      content: knowledgeBase.collections.overdue_consequences.answer
    };
  }
  
  if (matchesKeywords(message, ['customer care', 'contact', 'support', 'helpline'])) {
    return {
      type: 'info',
      category: 'general',
      content: knowledgeBase.general.customer_care.answer
    };
  }
  
  if (matchesKeywords(message, ['fees', 'charges', 'annual fee', 'costs'])) {
    return {
      type: 'info',
      category: 'general',
      content: knowledgeBase.general.fees_charges.answer
    };
  }
  
  if (matchesKeywords(message, ['security', 'safety', 'fraud', 'protect'])) {
    return {
      type: 'info',
      category: 'general',
      content: knowledgeBase.general.security_tips.answer
    };
  }
  
  if (matchesKeywords(message, ['credit score', 'cibil', 'credit report'])) {
    return {
      type: 'info',
      category: 'general',
      content: knowledgeBase.general.credit_score.answer
    };
  }
  
  return null;
};

/**
 * Default response when no match found
 */
const getDefaultResponse = () => {
  return {
    type: 'info',
    content: `I can help you with:

💳 **Account Management**
• Card activation & login
• Update personal details
• Credit limit queries

🚚 **Card Delivery**
• Track delivery status
• Change delivery address
• Report non-delivery

💰 **Transactions**
• View transaction history
• Convert to EMI
• International transactions
• Cashback & rewards

📄 **Billing**
• Download statements
• Billing cycle info
• Raise disputes

💸 **Payments**
• Make payment
• Setup autopay
• Payment methods

🚨 **Urgent Actions**
• Block/Unblock card
• Report fraud
• Dispute charges

📞 **Support**: 1800-XXX-XXXX (24/7)

What would you like help with?`
  };
};

// Utility Functions

/**
 * Check if message matches any of the keywords
 */
const matchesKeywords = (message, keywords) => {
  return keywords.some(keyword => message.includes(keyword.toLowerCase()));
};

/**
 * Extract amount from message
 */
const extractAmount = (message) => {
  const match = message.match(/₹?\s*(\d+(?:,\d+)*)/);
  return match ? parseInt(match[1].replace(/,/g, '')) : null;
};

/**
 * Extract tenure from message
 */
const extractTenure = (message) => {
  const match = message.match(/(\d+)\s*month/i);
  return match ? parseInt(match[1]) : null;
};

/**
 * Extract dispute reason
 */
const extractDisputeReason = (message) => {
  if (message.includes('fraud') || message.includes('unauthorized')) {
    return "Fraudulent transaction";
  } else if (message.includes('wrong') || message.includes('incorrect')) {
    return "Incorrect charge";
  } else if (message.includes('duplicate')) {
    return "Duplicate charge";
  }
  return "Other reason";
};

/**
 * Extract month from message
 */
const extractMonth = (message) => {
  const months = ['january', 'february', 'march', 'april', 'may', 'june', 
                  'july', 'august', 'september', 'october', 'november', 'december'];
  
  for (let i = 0; i < months.length; i++) {
    if (message.includes(months[i])) {
      const year = new Date().getFullYear();
      return `${year}-${String(i + 1).padStart(2, '0')}`;
    }
  }
  return null;
};

// Response Formatters

const formatBalanceResponse = (data) => {
  return `💳 **Account Summary**

**Credit Details:**
💰 Credit Limit: ₹${data.creditLimit.toLocaleString()}
✅ Available Credit: ₹${data.availableCredit.toLocaleString()}
⚠️ Outstanding: ₹${data.outstanding.toLocaleString()}

**Payment Info:**
📅 Due Date: ${data.dueDate}
💵 Minimum Due: ₹${data.minDue.toLocaleString()}
💵 Total Due: ₹${data.totalDue.toLocaleString()}

**Other Info:**
🎁 Reward Points: ${data.rewardPoints}
📊 Card Status: ${data.cardStatus}

💡 *Tip: Pay full amount to avoid interest charges!*`;
};

const formatTransactionsResponse = (result) => {
  let response = `📊 **Recent Transactions** (Last ${result.count} transactions)\n\n`;
  result.transactions.forEach((txn, index) => {
    response += `${index + 1}. **${txn.merchant}**\n`;
    response += `   📅 ${txn.date} | ₹${txn.amount.toLocaleString()} | ${txn.status}\n`;
    response += `   🏷️ ${txn.category} | ${txn.type}\n\n`;
  });
  response += `💰 **Total Spent:** ₹${result.totalSpent.toLocaleString()}`;
  return response;
};

const formatEMIResponse = (result) => {
  return `✅ ${result.message}

📊 **EMI Details:**
💰 Principal Amount: ₹${result.emiDetails.principalAmount.toLocaleString()}
📅 Tenure: ${result.emiDetails.tenure} months
💵 Monthly EMI: ₹${result.emiDetails.emiAmount.toLocaleString()}
📈 Interest Rate: ${result.emiDetails.interestRate}
💸 Total Interest: ₹${result.emiDetails.totalInterest.toLocaleString()}
💳 Total Payable: ₹${result.emiDetails.totalPayable.toLocaleString()}
🏷️ Processing Fee: ₹${result.emiDetails.processingFee}

📅 First EMI Date: ${result.emiDetails.firstEMIDate}

📋 Reference ID: ${result.referenceId}

View complete EMI schedule in the app under Transactions > EMI Details.`;
};

const formatDisputeResponse = (result) => {
  return `✅ ${result.message}

📋 **Dispute Details:**
🔢 Dispute ID: ${result.disputeDetails.disputeId}
📝 Reason: ${result.disputeDetails.reason}
📊 Status: ${result.disputeDetails.status}
📅 Raised On: ${result.disputeDetails.raisedDate}
⏰ Expected Resolution: ${result.disputeDetails.expectedResolution}

📄 **Documents Required:**
${result.disputeDetails.documentsNeeded.map(doc => `• ${doc}`).join('\n')}

🔔 **Next Steps:**
${result.nextSteps.map(step => `• ${step}`).join('\n')}

📞 For queries, call: ${result.contactSupport}`;
};

const formatPaymentResponse = (result) => {
  return `✅ ${result.message}

💳 **Payment Details:**
💰 Amount Paid: ₹${result.paymentDetails.amount.toLocaleString()}
💸 Method: ${result.paymentDetails.method}
🔢 Transaction ID: ${result.paymentDetails.transactionId}
📅 Credited On: ${result.paymentDetails.creditedOn}
📧 Receipt Number: ${result.paymentDetails.receiptNumber}

**Updated Balance:**
⚠️ New Outstanding: ₹${result.paymentDetails.newOutstanding.toLocaleString()}
✅ Available Credit: ₹${result.paymentDetails.availableCredit.toLocaleString()}

🎉 Thank you for your payment!`;
};

const formatAutopayResponse = (result) => {
  return `✅ ${result.message}

🔄 **Autopay Details:**
🏦 Bank Account: ${result.autopayDetails.accountNumber}
💳 Type: ${result.autopayDetails.type}
📅 Deduction: ${result.autopayDetails.deductionDay}
📊 Status: ${result.autopayDetails.status}
🚀 Effective From: ${result.autopayDetails.effectiveFrom}
🔢 Mandate ID: ${result.autopayDetails.mandateId}

**Next Deduction:**
📅 Date: ${result.nextDeduction.date}
💰 Amount: ₹${result.nextDeduction.estimatedAmount.toLocaleString()}

💡 Ensure sufficient balance in your bank account!`;
};

const formatRewardsResponse = (rewards) => {
  return `🎁 **Rewards Summary**

**Your Points:**
⭐ Total Points: ${rewards.totalPoints}
💰 Points Value: ₹${rewards.pointsValue.toFixed(2)}
⚠️ Expiring Soon: ${rewards.expiringPoints} points by ${rewards.expiryDate}

**Tier Status:**
🏅 Current Tier: ${rewards.tier}
⬆️ Next Tier: ${rewards.nextTier}
📊 Points Needed: ${rewards.pointsToNextTier}

**Earn Rate:** ${rewards.earnRate}

**Redemption Options:**
${rewards.redemptionOptions.map(opt => 
  `• ${opt.type}: ${opt.minPoints} points = ${opt.value}`
).join('\n')}

💡 Redeem points via App > Rewards > Redeem`;
};

const formatStatementResponse = (statement) => {
  return `📄 **Statement Details**

📅 Statement Month: ${statement.month}
📊 Statement Date: ${statement.statementDate}
⏰ Due Date: ${statement.dueDate}

**Summary:**
🛍️ Total Transactions: ${statement.totalTransactions}
💰 Total Spent: ₹${statement.totalSpent.toLocaleString()}
💵 Payments Received: ₹${statement.paymentsReceived.toLocaleString()}
📊 Closing Balance: ₹${statement.closingBalance.toLocaleString()}
💳 Minimum Due: ₹${statement.minDue.toLocaleString()}

📥 **Download:** [Click here](${statement.downloadUrl})
🔒 Password: ${statement.password}
📦 File Size: ${statement.fileSize}

Statement will be emailed to your registered email address.`;
};

const formatInternationalResponse = (result) => {
  return `✅ ${result.message}

🌍 **International Transaction Settings:**
📊 Status: ${result.settings.internationalEnabled ? 'ENABLED ✅' : 'DISABLED ❌'}
${result.settings.internationalEnabled ? `
💰 Daily Limit: $${result.settings.dailyLimit}
📅 Monthly Limit: $${result.settings.monthlyLimit}
💳 Markup Fee: ${result.settings.markupFee}
🌎 Allowed Regions: ${result.settings.allowedRegions.join(', ')}
⏰ Auto-disable: ${result.settings.autoDisable}
` : ''}

💡 *Tip: Enable only when traveling abroad for security.*`;
};

const formatReplacementResponse = (result) => {
  return `✅ ${result.message}

🆕 **Replacement Card Details:**
📝 Reason: ${result.replacementDetails.reason}
🔢 Request ID: ${result.replacementDetails.requestId}
🚫 Old Card: ${result.replacementDetails.oldCardNumber}
✨ New Card: ${result.replacementDetails.newCardNumber}
📅 Dispatch Date: ${result.replacementDetails.dispatchDate}
📦 Delivery: ${result.replacementDetails.estimatedDelivery}
🏠 Address: ${result.replacementDetails.deliveryAddress}
💰 Charges: ${result.replacementDetails.chargesWaived ? 'WAIVED' : '₹' + result.replacementDetails.charges}

🔒 Your old card has been blocked for security.
📍 Track your new card delivery in the app.`;
};

export default generateResponse;