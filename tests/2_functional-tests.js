/*
*
*
* FILL IN EACH FUNCTIONAL TEST BELOW COMPLETELY
* ---- DO NOT REMOVE THIS LINE ----
*
*/

const chaiHttp = require('chai-http');
const chai = require('chai');
const assert = chai.assert;
const server = require('../server'); // Make sure this path is correct for your setup

chai.use(chaiHttp);

suite('Functional Tests', function() {

    suite('GET /api/stock-prices/', function() {

        // Test 1: Viewing one stock
        test('Viewing one stock: GET request to /api/stock-prices/', function(done) {
            chai.request(server)
                .get('/api/stock-prices/')
                .query({ stock: 'GOOG' }) // Example stock
                .end(function(err, res) {
                    assert.equal(res.status, 200);
                    assert.isObject(res.body.stockData);
                    assert.equal(res.body.stockData.stock, 'GOOG');
                    assert.isNumber(res.body.stockData.price);
                    assert.property(res.body.stockData, 'likes'); // Ensure 'likes' property exists
                    done();
                });
        });

        // Test 2: Viewing one stock and liking it
        test('Viewing one stock and liking it: GET request to /api/stock-prices/', function(done) {
            chai.request(server)
                .get('/api/stock-prices/')
                .query({ stock: 'MSFT', like: true }) // Example stock with like
                .end(function(err, res) {
                    assert.equal(res.status, 200);
                    assert.isObject(res.body.stockData);
                    assert.equal(res.body.stockData.stock, 'MSFT');
                    assert.isNumber(res.body.stockData.price);
                    assert.equal(res.body.stockData.likes, 1); // Should be 1 because this is the first like from the test IP
                    done();
                });
        });

        // Test 3: Viewing the same stock and liking it again (should not increment likes)
        test('Viewing the same stock and liking it again: GET request to /api/stock-prices/', function(done) {
            // First, make a request to like the stock to ensure the IP is recorded
            chai.request(server)
                .get('/api/stock-prices/')
                .query({ stock: 'TSLA', like: true })
                .end(function(err, res) {
                    // Now, try liking it again from the "same IP" (which is your test runner's IP)
                    chai.request(server)
                        .get('/api/stock-prices/')
                        .query({ stock: 'TSLA', like: true })
                        .end(function(err, res) {
                            assert.equal(res.status, 200);
                            assert.isObject(res.body.stockData);
                            assert.equal(res.body.stockData.stock, 'TSLA');
                            assert.isNumber(res.body.stockData.price);
                            assert.equal(res.body.stockData.likes, 1); // Likes should still be 1 (due to unique IP per like constraint)
                            done();
                        });
                });
        });

        // Test 4: Viewing two stocks
        test('Viewing two stocks: GET request to /api/stock-prices/', function(done) {
            chai.request(server)
                .get('/api/stock-prices/')
                .query({ stock: ['AAPL', 'NFLX'] }) // Two example stocks
                .end(function(err, res) {
                    assert.equal(res.status, 200);
                    assert.isArray(res.body.stockData);
                    assert.equal(res.body.stockData.length, 2);
                    assert.equal(res.body.stockData[0].stock, 'AAPL');
                    assert.equal(res.body.stockData[1].stock, 'NFLX');
                    assert.isNumber(res.body.stockData[0].price);
                    assert.isNumber(res.body.stockData[1].price);
                    assert.property(res.body.stockData[0], 'rel_likes'); // For two stocks, expect 'rel_likes'
                    assert.property(res.body.stockData[1], 'rel_likes');
                    done();
                });
        });

        // Test 5: Viewing two stocks and liking them
        test('Viewing two stocks and liking them: GET request to /api/stock-prices/', function(done) {
            chai.request(server)
                .get('/api/stock-prices/')
                .query({ stock: ['AMZN', 'FB'], like: true }) // Two stocks, liking both
                .end(function(err, res) {
                    assert.equal(res.status, 200);
                    assert.isArray(res.body.stockData);
                    assert.equal(res.body.stockData.length, 2);
                    assert.equal(res.body.stockData[0].stock, 'AMZN');
                    assert.equal(res.body.stockData[1].stock, 'FB');
                    assert.isNumber(res.body.stockData[0].price);
                    assert.isNumber(res.body.stockData[1].price);
                    assert.property(res.body.stockData[0], 'rel_likes');
                    assert.property(res.body.stockData[1], 'rel_likes');
                    // The 'rel_likes' will be the difference in likes between the two stocks.
                    // If both are liked for the first time by the same IP, rel_likes will be 0.
                    // You might want to add assertions for rel_likes if you have a way to reset
                    // the database or guarantee a specific like state for testing.
                    done();
                });
        });

    });

});