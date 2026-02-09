/**
 * TODO (Assessment Task - Backend 2): Implement validation for POST /api/orders body.
 * Validate that req.body has:
 * - items: array of { productId: string, quantity: number }
 * - each item must have productId (non-empty string) and quantity (positive integer)
 * If invalid, respond with 400 and { error: '...' } and do not call next().
 * If valid, call next().
 */
function validateOrderBody(req, res, next) {
  const body = req.body || {};
  
  if (!body.items || !Array.isArray(body.items)) {
    return res.status(400).json({ error: 'items array is required' });
  }
  
  if (body.items.length === 0) {
    return res.status(400).json({ error: 'items array must not be empty' });
  }
  
  for (const item of body.items) {
    if (typeof item.productId !== 'string' || item.productId.trim() === '') {
      return res.status(400).json({ error: 'productId must be a non-empty string' });
    }
    
    if (typeof item.quantity !== 'number' || !Number.isInteger(item.quantity) || item.quantity <= 0) {
      return res.status(400).json({ error: 'quantity must be a positive integer' });
    }
  }
  
  next();
}

module.exports = { validateOrderBody };
