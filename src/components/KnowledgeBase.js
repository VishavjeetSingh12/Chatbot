// KnowledgeBase.js - Comprehensive knowledge base for credit card queries

export const knowledgeBase = {
  // Account & Onboarding
  account: {
    activation: {
      question: "How do I activate my credit card?",
      answer: "To activate your credit card:\n1. Call our 24/7 helpline at 1800-XXX-XXXX\n2. Use the mobile app: Go to Cards > Activate Card\n3. Enter the last 4 digits of your card and CVV\n4. Set your PIN\n\nActivation is instant and your card will be ready to use immediately.",
      keywords: ["activate", "activation", "new card", "enable card"]
    },
    
    login: {
      question: "How do I login to my account?",
      answer: "You can login using:\n\n• Mobile Number + OTP (Recommended)\n• Customer ID + Password\n• Biometric authentication (if enabled)\n\nFor first-time login, use your registered mobile number to receive OTP. Set up your password after first login.",
      keywords: ["login", "sign in", "access account", "password"]
    },
    
    update_details: {
      question: "How do I update my personal details?",
      answer: "Update your details via:\n\nApp: Profile > Personal Information\nWebsite: Login > My Account > Edit Profile\n\nYou can update:\n• Email address\n• Mobile number (requires OTP verification)\n• Residential address\n• Employment details\n\nNote: PAN and DOB cannot be changed online. Visit nearest branch for these changes.",
      keywords: ["update details", "change information", "edit profile", "update address"]
    },
    
    credit_limit: {
      question: "How is my credit limit decided?",
      answer: "Your credit limit is based on:\n\n• Monthly income\n• Credit score (CIBIL)\n• Existing debt obligations\n• Employment stability\n• Banking relationship\n\nYou can request a limit increase after 6 months of:\n• Timely payments\n• Regular usage\n• Good credit behavior\n\nLimit increases are subject to credit policy approval.",
      keywords: ["credit limit", "increase limit", "limit enhancement", "credit increase"]
    },
    
    kyc: {
      question: "What documents are required for KYC?",
      answer: "Required KYC documents:\n\n**Identity Proof (any one):**\n• Aadhaar Card\n• PAN Card\n• Passport\n• Voter ID\n\n**Address Proof (any one):**\n• Aadhaar Card\n• Utility Bills (within 3 months)\n• Rent Agreement\n• Bank Statement\n\n**Income Proof:**\n• Salary Slips (last 3 months)\n• ITR with computation\n• Form 16\n\nAll documents can be uploaded digitally via app.",
      keywords: ["kyc", "documents", "verification", "proof"]
    }
  },

  // Card Delivery
  delivery: {
    status: {
      question: "How do I track my card delivery?",
      answer: "Track your card delivery:\n\n• App: Home > Card Delivery Status\n• SMS: You'll receive tracking updates\n• Website: Login > Track Card\n\nTimeline:\n• Card dispatch: 2-3 days after approval\n• Delivery: 7-10 business days\n• Metro cities: 5-7 days\n\nYou'll receive SMS and email notifications at each stage.",
      keywords: ["track card", "delivery status", "where is my card", "card tracking"]
    },
    
    address_change: {
      question: "Can I change my delivery address?",
      answer: "Address changes:\n\n**Before Dispatch:** Yes, contact customer care immediately\n**After Dispatch:** Address cannot be changed\n\nTo change address:\n1. Call helpline: 1800-XXX-XXXX\n2. Provide new address details\n3. Verification via OTP\n4. Updated address will be confirmed\n\nAlternatively, you can reject the delivery and request re-dispatch to new address.",
      keywords: ["change address", "delivery address", "wrong address", "update delivery"]
    },
    
    not_received: {
      question: "What if I don't receive my card?",
      answer: "If card not received within 10 days:\n\n1. Check tracking status in app\n2. Verify delivery address\n3. Call customer care: 1800-XXX-XXXX\n4. File non-delivery complaint\n\nWe will:\n• Investigate with courier partner\n• Issue replacement card (no charges)\n• Dispatch to verified address\n• Provide priority delivery\n\nComplaint resolution: 3-5 business days",
      keywords: ["card not received", "didn't get card", "lost in transit", "non delivery"]
    },
    
    pin_mailer: {
      question: "When will I receive my PIN mailer?",
      answer: "PIN mailer details:\n\n• Sent separately from card for security\n• Delivery within 7-10 days\n• Sent to registered address\n\nDon't wait for PIN mailer:\n• Generate PIN instantly via app\n• Use ATM to set PIN\n• Call helpline for PIN generation\n\nFor security, destroy PIN mailer after use.",
      keywords: ["pin mailer", "pin delivery", "card pin", "set pin"]
    }
  },

  // Transactions & EMI
  transactions: {
    emi_conversion: {
      question: "How do I convert purchases to EMI?",
      answer: "EMI Conversion:\n\n**Eligibility:**\n• Minimum transaction: ₹2,500\n• Within 30 days of purchase\n• Account must be regular\n\n**Tenure Options:** 3, 6, 9, 12, 18, 24 months\n**Interest Rate:** Starting 12% p.a.\n\n**Process:**\n1. App: Transactions > Select Transaction > Convert to EMI\n2. SMS: CEMI<space>Last 4 digits to XXXXX\n3. Call: 1800-XXX-XXXX\n\nProcessing fee: 1% of transaction amount or ₹99 (whichever higher)",
      keywords: ["emi", "installment", "convert to emi", "easy payment"]
    },
    
    failed_transaction: {
      question: "Why did my transaction fail?",
      answer: "Common reasons for failed transactions:\n\n• Insufficient credit limit\n• Incorrect CVV/PIN\n• Expired card\n• International transaction disabled\n• Network issues\n• Merchant technical problems\n\nFailed transactions are auto-reversed within 5-7 working days.\n\nIf amount debited but transaction failed:\n1. Wait for auto-reversal (7 days)\n2. If not reversed, raise dispute in app\n3. Provide transaction details\n\nWe'll investigate and process refund within 5-7 working days.",
      keywords: ["failed transaction", "transaction declined", "payment failed", "declined"]
    },
    
    international_usage: {
      question: "How do I use my card internationally?",
      answer: "International Usage:\n\n**Enable International Transactions:**\n1. App: Settings > Card Controls > International Usage\n2. Select countries/regions\n3. Set transaction limit\n4. Enable for specific duration\n\n**Limits:**\n• Default: $500 per month\n• Can be increased up to credit limit\n\n**Charges:**\n• Foreign currency markup: 3.5%\n• ATM withdrawal: $3 per transaction\n\n**Tips:**\n• Inform bank about travel dates\n• Enable notifications\n• Keep customer care number handy\n• Check daily limits",
      keywords: ["international", "foreign transaction", "abroad", "overseas", "travel"]
    },
    
    cashback_rewards: {
      question: "How do cashback and rewards work?",
      answer: "Cashback & Rewards Program:\n\n**Cashback Categories:**\n• Dining: 5% cashback\n• Groceries: 3% cashback\n• Fuel: 1% cashback\n• Others: 0.5% cashback\n\n**Credit Timeline:** Within 90 days of transaction\n**Minimum Spend:** ₹500 per month\n**Maximum Cap:** ₹1,000 per month\n\n**Reward Points:**\n• 1 point = ₹0.25\n• Valid for 2 years\n• Redeemable via app\n\n**Check Rewards:**\nApp > Rewards > View Balance",
      keywords: ["cashback", "rewards", "points", "benefits", "offers"]
    },
    
    merchant_offers: {
      question: "What merchant offers are available?",
      answer: "Current Merchant Offers:\n\n**Dining Partners:**\n• Swiggy: 10% off up to ₹100\n• Zomato: 15% off on orders above ₹500\n\n**Shopping:**\n• Amazon: 5% instant discount\n• Flipkart: No cost EMI on purchases above ₹5,000\n\n**Travel:**\n• MakeMyTrip: ₹1,500 off on flights\n• OYO: 20% off on hotel bookings\n\n**Entertainment:**\n• BookMyShow: Buy 1 Get 1 on movie tickets\n• Netflix: 3 months subscription cashback\n\nCheck App > Offers for latest deals and T&C.",
      keywords: ["offers", "discounts", "merchant offers", "deals", "promotions"]
    }
  },

  // Bill & Statement
  billing: {
    billing_cycle: {
      question: "What is my billing cycle?",
      answer: "Billing Cycle Information:\n\n**Cycle Period:** 1st to 30th/31st of each month\n**Statement Generation:** 1st of next month\n**Due Date:** 20 days after statement date\n\nExample:\n• Bill Period: Dec 1-31\n• Statement Date: Jan 1\n• Payment Due: Jan 20\n\n**Important:**\n• Interest-free period: Up to 50 days\n• Pay full amount to avoid interest\n• Minimum due: 5% of outstanding\n\nSet reminders 3 days before due date!",
      keywords: ["billing cycle", "statement date", "due date", "bill period"]
    },
    
    download_statement: {
      question: "How do I download my statement?",
      answer: "Download Credit Card Statement:\n\n**Via App:**\n1. Login to app\n2. Go to Statements\n3. Select month\n4. Download PDF\n\n**Via Website:**\n1. Login to account\n2. Statements > View/Download\n3. Choose period\n4. Download or email\n\n**Email Statements:**\n• Auto-sent on statement generation date\n• Check registered email\n• Add no-reply@cardname.com to contacts\n\n**Statement includes:**\n• All transactions\n• Interest charges\n• Fees and charges\n• Reward points\n• Payment due date",
      keywords: ["download statement", "view statement", "bill download", "statement pdf"]
    },
    
    dispute_charge: {
      question: "How do I dispute a charge?",
      answer: "Dispute Process:\n\n**Eligibility:**\n• Within 60 days of transaction\n• Unauthorized/fraudulent charge\n• Incorrect amount\n• Service not received\n\n**File Dispute:**\n1. App: Transactions > Select Transaction > Report Issue\n2. Choose dispute reason\n3. Upload supporting documents\n4. Submit dispute\n\n**Documents Required:**\n• Transaction screenshot\n• Merchant communication\n• Proof of issue\n\n**Timeline:**\n• Acknowledgment: Instant\n• Investigation: 7-15 working days\n• Resolution: 30-45 days\n\nDisputed amount put on hold during investigation.",
      keywords: ["dispute", "wrong charge", "fraudulent", "unauthorized transaction", "report issue"]
    },
    
    interest_charges: {
      question: "How are interest charges calculated?",
      answer: "Interest Calculation:\n\n**When Interest Applies:**\n• When you pay less than total amount due\n• From transaction date (not due date)\n\n**Interest Rate:** 3.5% per month (42% p.a.)\n\n**Calculation:**\nDaily balance × Daily rate × Number of days\n\n**Example:**\nOutstanding: ₹10,000\nPaid: ₹2,000 (less than total)\nInterest: ₹10,000 × 3.5% = ₹350\n\n**Avoid Interest:**\n• Pay total amount due\n• Setup autopay for full amount\n• Pay before due date\n\n**Interest-Free Period:**\nUp to 50 days on new purchases when previous bill paid in full.",
      keywords: ["interest", "charges", "apr", "finance charges", "interest rate"]
    }
  },

  // Repayments
  repayment: {
    payment_methods: {
      question: "What are the payment options?",
      answer: "Payment Methods Available:\n\n**Online:**\n• UPI (Instant credit)\n• Net Banking (Instant)\n• Debit Card (Instant)\n• NEFT/RTGS (2-3 hours)\n\n**Offline:**\n• Branch cash payment\n• Cheque deposit at branch\n• Cash at ATM (selected locations)\n\n**Autopay:**\n• Auto-debit from bank account\n• Minimum or full amount\n• Never miss due date\n\n**Recommended:** UPI for instant credit and no charges\n\nAll payments through app are free of charge!",
      keywords: ["payment", "pay bill", "payment methods", "how to pay"]
    },
    
    minimum_due: {
      question: "What is minimum amount due?",
      answer: "Minimum Amount Due (MAD):\n\n**Calculation:**\n5% of outstanding balance OR ₹100 (whichever higher)\n\n**What it includes:**\n• 5% of principal\n• 100% of overlimit amount\n• 100% of fees and charges\n• EMI installments\n• Previous unpaid MAD\n\n**Important Warning:**\nPaying only minimum:\n• Accrues interest charges (42% p.a.)\n• Loses interest-free period\n• Affects credit score negatively\n• Debt can grow significantly\n\n**Best Practice:**\nAlways pay total amount due to:\n• Avoid interest\n• Maintain good credit score\n• Keep interest-free period\n\nMinimum due is for emergency situations only!",
      keywords: ["minimum due", "mad", "minimum payment", "partial payment"]
    },
    
    autopay_setup: {
      question: "How do I setup autopay?",
      answer: "Autopay Setup:\n\n**Process:**\n1. App: Payments > Auto-pay Setup\n2. Select linked bank account\n3. Choose payment type:\n   - Minimum Amount Due\n   - Total Amount Due (Recommended)\n   - Fixed Amount\n4. Set deduction date (on or before due date)\n5. E-mandate authentication\n\n**Benefits:**\n• Never miss payment\n• No late fees\n• Maintains credit score\n• Hassle-free\n\n**Important:**\n• Ensure sufficient balance in bank\n• Autopay deducts 2 days before due date\n• Can cancel anytime\n• Backup SMS reminder sent\n\n**Modify Autopay:**\nApp > Payments > Manage Autopay",
      keywords: ["autopay", "auto debit", "automatic payment", "standing instruction"]
    },
    
    advance_payment: {
      question: "Can I make advance payment?",
      answer: "Advance Payment:\n\n**Yes, you can make advance payments!**\n\n**Benefits:**\n• Increases available credit limit\n• No interest on advance amount\n• Can use for future purchases\n• Shows as credit balance\n\n**Process:**\n1. Use any payment method\n2. Pay before statement generation\n3. Amount reflects immediately\n4. Available credit increases\n\n**Example:**\nCredit Limit: ₹50,000\nOutstanding: ₹15,000\nAdvance Payment: ₹20,000\nAvailable Credit: ₹55,000\n\n**Note:**\n• Advance amount doesn't earn interest\n• Can be used for purchases\n• Not refundable (stays as credit balance)\n• Ideal for large upcoming purchases",
      keywords: ["advance payment", "early payment", "pay in advance", "prepayment"]
    },
    
    payment_failure: {
      question: "What if my payment fails?",
      answer: "Payment Failure Resolution:\n\n**Common Reasons:**\n• Insufficient bank balance\n• Bank server down\n• Incorrect payment details\n• Daily transaction limit exceeded\n• Technical issues\n\n**Immediate Actions:**\n1. Check if amount debited from bank\n2. Wait 30 minutes for auto-reversal\n3. Retry payment\n4. Use alternate payment method\n\n**If Amount Debited:**\n• Credit reflects within 24 hours\n• Check Payment History in app\n• Contact support if not credited in 48 hours\n\n**Avoid Late Fees:**\n• Don't wait till last day\n• Keep multiple payment methods\n• Setup autopay as backup\n• Enable payment reminders\n\nFor urgent issues: Call 1800-XXX-XXXX",
      keywords: ["payment failed", "payment not credited", "transaction failed", "payment issue"]
    }
  },

  // Collections (Overdue Accounts)
  collections: {
    overdue_consequences: {
      question: "What happens if I miss payment?",
      answer: "Consequences of Missed Payment:\n\n**Immediate Impact:**\n• Late payment fee: ₹500-₹1,000\n• Interest on entire outstanding\n• Loss of interest-free period\n\n**Credit Score Impact:**\n• 30 days late: -50 to -100 points\n• 60 days late: -100 to -150 points\n• 90+ days: Severe negative impact\n\n**Account Status:**\n• 30 days: Account marked overdue\n• 60 days: Reported to credit bureaus\n• 90 days: Card may be blocked\n• 180 days: Written off (worst impact)\n\n**Additional Actions:**\n• Collection calls/emails\n• Legal notice\n• Possible legal action\n\n**Avoid This:**\n• Setup payment reminders\n• Use autopay\n• Contact us BEFORE missing payment",
      keywords: ["overdue", "missed payment", "late payment", "consequences", "what happens"]
    },
    
    waiver_request: {
      question: "Can I get late fee waived?",
      answer: "Late Fee Waiver:\n\n**Eligibility:**\n• First-time late payment\n• Long-standing customer\n• Good payment history\n• Valid reason for delay\n\n**One-Time Waiver:**\nAvailable once per year for genuine cases\n\n**Request Process:**\n1. Call customer care: 1800-XXX-XXXX\n2. Explain situation\n3. Request waiver\n4. Subject to approval\n\n**Approval Factors:**\n• Payment history\n• Reason for delay\n• Current account status\n• Customer relationship\n\n**Not Eligible:**\n• Repeated late payments\n• Account in collections\n• Multiple waivers requested\n\n**Best Approach:**\n• Clear outstanding amount first\n• Then request waiver\n• Be honest about situation\n• Commit to timely future payments",
      keywords: ["waiver", "late fee waiver", "remove charges", "forgive late fee"]
    },
    
    settlement_options: {
      question: "What are my debt settlement options?",
      answer: "Debt Settlement Options:\n\n**Option 1: Full Payment**\n• Pay entire outstanding\n• No negative impact\n• Account returns to normal\n\n**Option 2: Restructuring**\n• Convert to term loan\n• Fixed monthly EMI\n• Extended tenure\n• Lower monthly burden\n\n**Option 3: One-Time Settlement (OTS)**\n• Pay reduced amount (60-80% of outstanding)\n• Account closed\n• SEVERE credit score impact\n• Marked as 'Settled' (not 'Closed')\n• Stays on report for 7 years\n\n**Recommendation:**\nAvoid OTS if possible. Consider:\n• Restructuring first\n• Family support\n• Personal loan at lower rate\n• Selling assets if necessary\n\n**Contact Collections Team:**\nPhone: 1800-XXX-XXXX\nEmail: collections@cardname.com\n\nWe'll work with you to find best solution!",
      keywords: ["settlement", "debt settlement", "ots", "one time settlement", "restructure"]
    },
    
    legal_notice: {
      question: "I received a legal notice, what should I do?",
      answer: "Legal Notice - Action Required:\n\n**Don't Ignore It!**\n\n**Immediate Steps:**\n1. Read notice carefully\n2. Note the deadline\n3. Contact our legal team immediately\n4. Discuss settlement options\n\n**What We Offer:**\n• Payment plan negotiations\n• Restructuring options\n• Settlement discussions\n• Avoid legal proceedings\n\n**Contact Priority Helpline:**\nPhone: 1800-XXX-XXXX (Press 2 for legal matters)\nEmail: legal@cardname.com\nTiming: Mon-Sat, 9 AM - 6 PM\n\n**Important:**\n• Legal action is last resort\n• We prefer amicable resolution\n• Multiple payment options available\n• Professional, respectful handling\n\n**Bring to Discussion:**\n• Notice copy\n• Account details\n• Financial situation\n• Proposed payment plan\n\nWe're here to help resolve this!",
      keywords: ["legal notice", "lawyer letter", "court notice", "legal action"]
    },
    
    contact_collections: {
      question: "How do I contact the collections team?",
      answer: "Collections Team Contact:\n\n**Phone Support:**\n• Helpline: 1800-XXX-XXXX\n• Press 3 for Collections\n• Available: Mon-Sat, 9 AM - 7 PM\n\n**Email Support:**\n• collections@cardname.com\n• Response within 24 hours\n• Include: Name, Card number, Query\n\n**What We Can Help With:**\n• Payment plans\n• Restructuring options\n• Settlement discussions\n• Fee waivers\n• Account status\n• Legal matter resolution\n\n**Before You Call:**\nKeep ready:\n• Card details\n• Outstanding amount\n• Your financial situation\n• Proposed payment plan\n\n**Our Commitment:**\n• Respectful communication\n• Flexible solutions\n• Privacy maintained\n• No harassment\n\n**Relief Programs Available:**\n• Income loss support\n• Medical emergency plans\n• Natural disaster relief\n• Job loss assistance",
      keywords: ["contact collections", "collections team", "overdue help", "payment help"]
    }
  },

  // General FAQs
  general: {
    customer_care: {
      question: "How do I contact customer care?",
      answer: "Customer Care Contacts:\n\n**24/7 Helpline:**\n• Phone: 1800-XXX-XXXX (Toll-free)\n• From mobile: +91-XX-XXXX-XXXX\n\n**Email Support:**\n• General: support@cardname.com\n• Complaints: complaints@cardname.com\n• Response: Within 24 hours\n\n**Chat Support:**\n• App: Home > Help > Chat\n• Website: Bottom-right chat icon\n• Available: 24/7\n\n**Social Media:**\n• Twitter: @CardNameCare\n• Facebook: /CardNameSupport\n• Response: Within 2 hours\n\n**Branch Visit:**\n• Find nearest branch in app\n• Carry ID proof and card\n• Token-based service\n\n**Escalation:**\nNot satisfied? Email: escalations@cardname.com",
      keywords: ["customer care", "contact", "support", "helpline", "help"]
    },
    
    fees_charges: {
      question: "What are the fees and charges?",
      answer: "Credit Card Fees & Charges:\n\n**Annual Fee:**\n• First year: ₹500 (may be waived)\n• Renewal: ₹500 (waived on ₹1,00,000 annual spend)\n\n**Transaction Fees:**\n• Cash withdrawal: 2.5% (min ₹500)\n• Cash advance: 2.5% (min ₹500)\n• Foreign transaction: 3.5%\n\n**Default Charges:**\n• Late payment: ₹500-₹1,000\n• Over-limit: ₹500\n• Cheque bounce: ₹500\n• Duplicate statement: ₹100\n• Card replacement: ₹100\n\n**Interest:**\n• Retail purchases: 3.5% per month\n• Cash withdrawal: 3.5% per month\n\n**GST:**\n18% GST applicable on all fees\n\nView complete fee schedule: cardname.com/fees",
      keywords: ["fees", "charges", "annual fee", "costs", "pricing"]
    },
    
    security_tips: {
      question: "How do I keep my card safe?",
      answer: "Credit Card Security Tips:\n\n**Do's:**\n✓ Memorize PIN, never write it down\n✓ Sign back of card immediately\n✓ Enable transaction alerts\n✓ Use secure websites (HTTPS)\n✓ Cover keypad while entering PIN\n✓ Check statements regularly\n✓ Report suspicious transactions immediately\n✓ Enable card controls in app\n\n**Don'ts:**\n✗ Never share CVV/PIN/OTP\n✗ Don't save card details on websites\n✗ Avoid public WiFi for transactions\n✗ Don't respond to suspicious emails/calls\n✗ Never click unknown links\n✗ Don't lend card to anyone\n\n**If Card Compromised:**\n1. Block card immediately (App or call)\n2. Report unauthorized transactions\n3. Change passwords\n4. Monitor statements\n\n**Remember:**\nBank never asks for PIN/CVV/OTP",
      keywords: ["security", "safety", "fraud protection", "secure card", "tips"]
    },
    
    credit_score: {
      question: "How does this card affect my credit score?",
      answer: "Credit Score Impact:\n\n**Positive Impact:**\n• Timely payments (+100 points over time)\n• Low credit utilization (<30%)\n• Long credit history\n• Mix of credit types\n\n**Negative Impact:**\n• Missed/late payments (-50 to -150 points)\n• High utilization (>70%)\n• Multiple applications\n• Defaults or settlements (-200+ points)\n\n**Best Practices:**\n• Pay full amount on time\n• Keep utilization below 30%\n• Don't close old cards\n• Limit credit applications\n• Check score quarterly (free)\n\n**Credit Utilization Example:**\nLimit: ₹50,000\nGood: Below ₹15,000 (30%)\nAverage: ₹15,000-₹35,000 (30-70%)\nPoor: Above ₹35,000 (70%+)\n\n**Check Your Score:**\nApp > Credit Score (Updated monthly, free)",
      keywords: ["credit score", "cibil", "credit report", "credit rating", "credit health"]
    }
  }
};

// Category mappings for quick access
export const categories = {
  account: "💳 Account & Onboarding",
  delivery: "🚚 Card Delivery",
  transactions: "💰 Transaction & EMI",
  billing: "📄 Bill & Statement",
  repayment: "💸 Repayments",
  collections: "🚨 Collections",
  general: "ℹ️ General"
};

// Extract all keywords for intent matching
export const getAllKeywords = () => {
  const keywords = [];
  Object.entries(knowledgeBase).forEach(([category, topics]) => {
    Object.entries(topics).forEach(([topic, data]) => {
      keywords.push({
        category,
        topic,
        keywords: data.keywords,
        answer: data.answer
      });
    });
  });
  return keywords;
};

export default knowledgeBase;