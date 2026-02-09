const { getProductById } = require('../productsController');
const { products } = require('../../data/mockData');

describe('getProductById', () => {
  let req, res;

  beforeEach(() => {
    req = {
      params: {}
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
  });

  it('returns 404 when product is not found', () => {
    req.params.id = 'nonexistent-id';
    getProductById(req, res);
    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ error: 'Product not found' });
  });

  it('returns the product when found', () => {
    const product = products[0];
    req.params.id = product.id;
    getProductById(req, res);
    expect(res.json).toHaveBeenCalledWith(product);
  });

  it('handles valid product ID from mock data', () => {
    req.params.id = 'prod1';
    getProductById(req, res);
    const calledWithProduct = res.json.mock.calls[0][0];
    expect(calledWithProduct.id).toBe('prod1');
    expect(calledWithProduct.name).toBe('Wireless Noise-Cancelling Headphones');
    expect(res.status).not.toHaveBeenCalled();
  });

  it('returns 404 for empty string ID', () => {
    req.params.id = '';
    getProductById(req, res);
    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ error: 'Product not found' });
  });

  it('returns 404 for undefined ID', () => {
    req.params.id = undefined;
    getProductById(req, res);
    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ error: 'Product not found' });
  });
});