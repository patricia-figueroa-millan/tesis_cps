import React, { Component } from 'react';
import { Menu, Icon, Layout, Badge } from 'antd';
const { Header } = Layout;
const SubMenu = Menu.SubMenu;
const MenuItemGroup = Menu.ItemGroup;
import avater from '../style/imgs/usr.jpg';


class HeaderCustom extends Component {
    state = {
        user: 'Luis Saltos'
    };
    render() {
        return (
            <Header style={{ background: '#fff', padding: 0, height: 65 }} className="custom-theme" >
                <Icon
                    className="trigger custom-trigger"
                    type={this.state.collapsed ? 'menu-unfold' : 'menu-fold'}
                    onClick={this.props.toggle}
                />
                <Menu
                    mode="horizontal"
                    style={{ lineHeight: '64px', float: 'right' }}
                >
                    <Menu.Item key="1">
                        <Badge overflowCount={10} style={{marginLeft: 10}}>
                            <Icon type="mail" />
                        </Badge>
                    </Menu.Item>
                    <SubMenu title={<span className="avatar"><img src={avater} alt="avater" /><i className="on bottom b-white" /></span>}>
                        <MenuItemGroup title="Control de usuario">
                            <Menu.Item key="setting:1">Prueba 1</Menu.Item>
                            <Menu.Item key="setting:2">Prueba 2</Menu.Item>
                        </MenuItemGroup>
                        <MenuItemGroup title="Avanzado">
                            <Menu.Item key="setting:3">Configuracion</Menu.Item>
                            <Menu.Item key="setting:4">Salir</Menu.Item>
                        </MenuItemGroup>
                    </SubMenu>
                </Menu>
                <style>{`
                    .ant-menu-submenu-horizontal > .ant-menu {
                        width: 120px;
                        left: -40px;
                    }
                `}</style>
            </Header>
        )
    }
}

export default HeaderCustom;
