const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

export function getHealth(req, res) {
  res.status(200).json({
    success: true,
    status: 'ok',
    service: 'saarthi-ai-api',
    timestamp: new Date().toISOString(),
  });
}

export function submitContact(req, res) {
  const name = sanitizeText(req.body?.name);
  const email = sanitizeText(req.body?.email).toLowerCase();
  const topic = sanitizeText(req.body?.topic) || 'General Inquiry';
  const message = sanitizeText(req.body?.message);

  if (!name || name.length < 2 || name.length > 100) {
    return res.status(400).json({
      success: false,
      error: 'Please provide your name (2–100 characters).',
    });
  }

  if (!email || !EMAIL_REGEX.test(email) || email.length > 254) {
    return res.status(400).json({
      success: false,
      error: 'Please provide a valid email address.',
    });
  }

  if (!message || message.length < 10 || message.length > 2000) {
    return res.status(400).json({
      success: false,
      error: 'Please enter a message between 10 and 2000 characters.',
    });
  }

  // In production, forward to support ticketing or transactional email service.
  console.info(
    `[Contact] Received inquiry | topic="${topic}" | length=${message.length} | at=${new Date().toISOString()}`
  );

  return res.status(201).json({
    success: true,
    message: 'Thank you for reaching out. Our support team will get back to you soon.',
  });
}

export function submitDeleteAccount(req, res) {
  const email = sanitizeText(req.body?.email).toLowerCase();
  const reason = sanitizeText(req.body?.reason);

  if (!email || !EMAIL_REGEX.test(email) || email.length > 254) {
    return res.status(400).json({
      success: false,
      error: 'Please provide the valid registered email address.',
    });
  }

  if (reason.length > 1000) {
    return res.status(400).json({
      success: false,
      error: 'Reason must be 1000 characters or fewer.',
    });
  }

  // Note: Submitting this form logs a deletion request for verification.
  // It does not automatically purge Firebase records without verified backend identity.
  console.info(
    `[AccountDeletion] Request logged | hasReason=${Boolean(reason)} | at=${new Date().toISOString()}`
  );

  return res.status(202).json({
    success: true,
    message:
      'Your account deletion request has been received. Our team will verify ownership and process your request in accordance with our Privacy Policy.',
  });
}
