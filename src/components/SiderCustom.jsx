import React, { Component } from 'react';
import { Layout, Menu, Icon } from 'antd';
const { Sider } = Layout;
const SubMenu = Menu.SubMenu;
import { Link } from 'react-router';

class SiderCustom extends Component {
    state = {
        collapsed: false,
        mode: 'inline',
        selectedKey: ''
    };

    componentDidMount() {
        const _path = this.props.path;
        this.setState({
            openKey: _path.substr(0, _path.lastIndexOf('/')),
            selectedKey: _path
        });
    }

    componentWillReceiveProps(nextProps) {
        this.onCollapse(nextProps.collapsed);
    }

    onCollapse = (collapsed) => {
        this.setState({
            collapsed,
            mode: collapsed ? 'vertical' : 'inline',
        });
    };

    menuClick = e => {
        this.setState({
            selectedKey: e.key
        });
    };

    render() {
        return (
            <Sider
                trigger={null}
                breakpoint="lg"
                collapsible
                collapsed={this.props.collapsed}
                onCollapse={this.onCollapse}
                style={{ overflowY: 'auto' }}
            >
                <div className="logo" />
                <Menu
                    onClick={this.menuClick}
                    theme="dark"
                    mode={this.state.mode}
                    selectedKeys={[this.state.selectedKey]}
                >
                    
                    <Menu.Item key="/app/dashboard/index">
                        <Link to={'/app/dashboard/index'}><Icon type="mobile" /><span className="nav-text">Home</span></Link>
                    </Menu.Item>
                    <Menu.Item key="/app/dashboard/control-nodos">
                        <Link to={'/app/dashboard/control-nodos'}><Icon type="mobile" /><span className="nav-text">Control de Nodos</span></Link>
                    </Menu.Item>
                    <Menu.Item key="/app/dashboard/historico">
                        <Link to={'/app/dashboard/historico'}><Icon type="mobile" /><span className="nav-text">Histórico</span></Link>
                    </Menu.Item>
                </Menu>
                <style>
                    {`
                    #nprogress .spinner{
                        left: ${this.state.collapsed ? '70px' : '206px'};
                        right: 0 !important;
                    }
                    `}
                </style>
            </Sider>
        )
    }
}

export default SiderCustom;





/*
                    <SubMenu
                        key="/app/android"
                        title={<span><Icon type="android" /><span className="nav-text">Android</span></span>}
                    >
                        <Menu.Item key="/app/android/nougat"><Link to={'/app/android/nougat'}>nougat</Link></Menu.Item>
                    </SubMenu>
                    <SubMenu
                        key="/app/ios"
                        title={<span><Icon type="apple" /><span className="nav-text">ios</span></span>}
                    >
                        <Menu.Item key="/app/ios/iphone"><Link to={'/app/ios/iphone'}>iPhone</Link></Menu.Item>
                    </SubMenu>
                    */