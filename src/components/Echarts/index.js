// import React, { Component } from 'react';
// import { View, StyleSheet, Platform, Text } from 'react-native';
// import { WebView } from "react-native-webview";
// import renderChart from './renderChart';
// import echarts from './echarts.min';

// export default class App extends Component {

//   constructor(props) {
//     super(props);
//     this.setNewOption = this.setNewOption.bind(this);
//   }


//   componentWillReceiveProps(nextProps) {
//     if (nextProps.option !== this.props.option) {
//       this.refs.chart.reload();
//     }
//   }

//   setNewOption(option) {
//     this.refs.chart.postMessage(JSON.stringify(option));
//   }

//   render() {
//     return (
//       <View style={{ flex: 1, height: this.props.height || 400, }}>
//         <WebView
//           ref="chart"
//           scrollEnabled={false}
//           injectedJavaScript={renderChart(this.props)}
//           style={{
//             height: this.props.height || 400,
//             backgroundColor: this.props.backgroundColor || 'transparent'
//           }}
//           scalesPageToFit={Platform.OS !== 'ios'}
//           originWhitelist={['*']}
//           // source={require('./tpl.html')}
//           source={require('./tpl.html')}
//           onMessage={event => this.props.onPress ? this.props.onPress(JSON.parse(event.nativeEvent.data)) : null}
//         />
//       </View>
//     );
//   }
// }

import React, { Component } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import WebView from 'react-native-webview'
import renderChart from './renderChart';
import echarts from './echarts.min';

// Handle functions in option
const stringify = obj => JSON.stringify(obj, (key, val) => {
  if (typeof val === 'function') {
    return val.toString();
  }
  return val;
});

export default class App extends Component {
  constructor(props) {
    super(props);
  }

  // 预防过渡渲染
  shouldComponentUpdate(nextProps, nextState) {
    const thisProps = this.props || {}
    nextProps = nextProps || {}
    if (Object.keys(thisProps).length !== Object.keys(nextProps).length) {
      return true
    }
    for (const key in nextProps) {
      if (JSON.stringify(thisProps[key]) != JSON.stringify(nextProps[key])) {
        // console.log('props', key, thisProps[key], nextProps[key])
        return true
      }
    }
    return false
  }

  componentWillReceiveProps(nextProps) {
    if (nextProps.option !== this.props.option) {
      // 解决数据改变时页面闪烁的问题
      this.refs.chart.injectJavaScript(renderChart(nextProps))
    }
  }


  handleMessage = (evt) => {
    const message = JSON.parse(evt.nativeEvent.data)
    this.props.handleMessage(message);
  }

  render() {
    return (
      <View style={{ flex: 1, height: this.props.height || 400, }}>
        <WebView
          ref="chart"
          scrollEnabled={false}
          injectedJavaScript={renderChart(this.props)}
          style={{
            height: this.props.height || 400,
            backgroundColor: this.props.backgroundColor || 'transparent'
          }}
          scalesPageToFit={Platform.OS !== 'ios'}
          originWhitelist={['*']}
          // source={Platform.OS==='ios' ? require('./tpl.html'):{uri:'file:///android_asset/tpl.html'}}
          source={{ uri: 'https://iot.sh-liangxin.com/book/a1/tpl.html' }}
          onMessage={event => this.props.onPress ? this.props.onPress(JSON.parse(event.nativeEvent.data)) : null}
        />
      </View>
    );
  }
}