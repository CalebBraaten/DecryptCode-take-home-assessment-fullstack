const { validateOrderBody } = require('../validateOrderBody');

describe('validateOrderBody', () => {
  let req, res, next;

  beforeEach(() => {
    req = {
      body: {}
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    next = jest.fn();
  });

  it('calls next() for valid order body with email', () => {
    req.body = {
      customerEmail: 'test@example.com',
      items: [
        { productId: 'prod1', quantity: 2 },
        { productId: 'prod2', quantity: 1 }
      ]
    };
    validateOrderBody(req, res, next);
    expect(next).toHaveBeenCalled();
    expect(res.status).not.toHaveBeenCalled();
  });

  it('calls next() for valid order body without email', () => {
    req.body = {
      items: [
        { productId: 'prod1', quantity: 1 }
      ]
    };
    validateOrderBody(req, res, next);
    expect(next).toHaveBeenCalled();
    expect(res.status).not.toHaveBeenCalled();
  });

  it('returns 400 when items is missing', () => {
    req.body = {};
    validateOrderBody(req, res, next);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(next).not.toHaveBeenCalled();
  });

  it('returns 400 when items is not an array', () => {
    req.body = {
      items: 'not an array'
    };
    validateOrderBody(req, res, next);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(next).not.toHaveBeenCalled();
  });

  it('returns 400 when items array is empty', () => {
    req.body = {
      items: []
    };
    validateOrderBody(req, res, next);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(next).not.toHaveBeenCalled();
  });

  it('returns 400 when item is missing productId', () => {
    req.body = {
      items: [
        { quantity: 2 }
      ]
    };
    validateOrderBody(req, res, next);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(next).not.toHaveBeenCalled();
  });

  it('returns 400 when productId is not a string', () => {
    req.body = {
      items: [
        { productId: 123, quantity: 2 }
      ]
    };
    validateOrderBody(req, res, next);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(next).not.toHaveBeenCalled();
  });

  it('returns 400 when productId is an empty string', () => {
    req.body = {
      items: [
        { productId: '', quantity: 2 }
      ]
    };
    validateOrderBody(req, res, next);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(next).not.toHaveBeenCalled();
  });

  it('returns 400 when item is missing quantity', () => {
    req.body = {
      items: [
        { productId: 'prod1' }
      ]
    };
    validateOrderBody(req, res, next);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(next).not.toHaveBeenCalled();
  });

  it('returns 400 when quantity is not a number', () => {
    req.body = {
      items: [
        { productId: 'prod1', quantity: 'two' }
      ]
    };
    validateOrderBody(req, res, next);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(next).not.toHaveBeenCalled();
  });

  it('returns 400 when quantity is zero', () => {
    req.body = {
      items: [
        { productId: 'prod1', quantity: 0 }
      ]
    };
    validateOrderBody(req, res, next);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(next).not.toHaveBeenCalled();
  });

  it('returns 400 when quantity is negative', () => {
    req.body = {
      items: [
        { productId: 'prod1', quantity: -1 }
      ]
    };
    validateOrderBody(req, res, next);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(next).not.toHaveBeenCalled();
  });

  it('returns 400 when quantity is not an integer', () => {
    req.body = {
      items: [
        { productId: 'prod1', quantity: 1.5 }
      ]
    };
    validateOrderBody(req, res, next);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(next).not.toHaveBeenCalled();
  });

  it('handles multiple items with valid structure', () => {
    req.body = {
      items: [
        { productId: 'prod1', quantity: 1 },
        { productId: 'prod2', quantity: 10 },
        { productId: 'prod3', quantity: 99 }
      ]
    };
    validateOrderBody(req, res, next);
    expect(next).toHaveBeenCalled();
    expect(res.status).not.toHaveBeenCalled();
  });

  it('returns 400 when one item in array is invalid', () => {
    req.body = {
      items: [
        { productId: 'prod1', quantity: 2 },
        { productId: 'prod2', quantity: -1 }
      ]
    };
    validateOrderBody(req, res, next);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(next).not.toHaveBeenCalled();
  });

  it('calls next() for positive integer quantities', () => {
    req.body = {
      items: [
        { productId: 'prod1', quantity: 1 }
      ]
    };
    validateOrderBody(req, res, next);
    expect(next).toHaveBeenCalled();
  });

  it('calls next() for large positive integer quantities', () => {
    req.body = {
      items: [
        { productId: 'prod1', quantity: 100 }
      ]
    };
    validateOrderBody(req, res, next);
    expect(next).toHaveBeenCalled();
  });
});