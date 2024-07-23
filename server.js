require('core-js/fn/object/assign');
const webpack = require('webpack');
const WebpackDevServer = require('webpack-dev-server');
const config = require('./webpack.dev.config');

/**
 * Flag indicating whether webpack compiled for the first time.
 * @type {boolean}
 */
let isInitialCompilation = true;

const compiler = webpack(config);


new WebpackDevServer(compiler, config.devServer)
  .listen(config.devServer.port, 'localhost', (err) => {
    if (err) {
      console.log(err);
    }
    console.log('Listening at localhost:' + config.devServer.port);
  });

compiler.plugin('done', () => {
  if (isInitialCompilation) {
    // Ensures that we log after webpack printed its stats (is there a better way?)
    setTimeout(() => {
      console.log('\nPROYECTO DASHBOARD ORNACOL\n');
      console.log('LUIS SALTOS\n');
      console.log('  Open in iframe mode:\t\x1b[33m%s\x1b[0m', 'http://localhost:' + config.devServer.port + '/DashboardORNACOL/');
      //console.log('  Open in inline mode:\t\x1b[33m%s\x1b[0m', 'http://localhost:' + config.devServer.port + '/\n');
    }, 350);
  }
  isInitialCompilation = false;
});
