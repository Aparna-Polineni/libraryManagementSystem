const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
    mode : 'development',
  entry: './src/main.ts',       //entry point of app
    resolve: {
    extensions: ['.ts', '.js']  //file extensions to handle which allows TS + JS imports
  },
    module: {
    rules: [
      {
        test: /\.ts$/,           //handle .ts files using ts-loader
        use: 'ts-loader',
        exclude: /node_modules/    //compile using ts-loader
    }
]
    },
  output: {
    filename: 'bundle.js',      //final JS bundle name
    path: path.resolve(__dirname, 'dist')  //output directory
  },
    plugins: [               //plugins to enhance webpack functionality 
    new HtmlWebpackPlugin({
      template: './src/index.html'  //use our custom index.html as template
    }),
  ],
  devServer:{
    static: './dist',  //serve files from dist directory
    port: 4200,        //dev server port
    open: true        //open browser on server start
  }
};