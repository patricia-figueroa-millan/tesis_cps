import React, { Component } from 'react';
import { Layout } from 'antd';
const { Content, Footer } = Layout;
import './style/index.less';
import SiderCustom from './components/SiderCustom';
import HeaderCustom from './components/HeaderCustom';

class App extends Component {
    state = {
        collapsed: false,
    };
    toggle = () => {
        this.setState({
            collapsed: !this.state.collapsed,
        });
    };
    render() {
        return (
            <Layout className="ant-layout-has-sider">
                <SiderCustom
                    path={this.props.location.pathname}
                    collapsed={this.state.collapsed}
                />
                <Layout>
                    <HeaderCustom toggle={this.toggle} />
                    <Content style={{ margin: "0 16px", overflow: "initial" }}>
                        {this.props.children}
                    </Content>
                    <Footer style={{ textAlign: "center" }}>
                        <div style={{ fontWeight: "bold" }}>
                            INSTITUTO TECNOLÓGICO DE COLIMA
                        </div>
                        <div>MAESTRÍA EN SISTEMAS COMPUTACIONALES</div>
                        <div>Ing. Luis Manuel Saltos Pineda</div>
                    </Footer>
                </Layout>
            </Layout>
        );
    }
}

export default App;
