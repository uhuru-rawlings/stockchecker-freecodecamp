'use strict';

module.exports = function (app) {

  app.route('/api/stock-prices')
    .get(function (req, res){
      console.log('API request received:', res.body);
    });
    
};
