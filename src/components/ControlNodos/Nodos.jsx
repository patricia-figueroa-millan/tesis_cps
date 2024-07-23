import React, { Component } from 'react';
import { observer } from 'mobx-react';
import { Card, Row, Col, Table, Button, Modal, Form, Input, Spin } from 'antd';
import BreadcrumbCustom from '../BreadcrumbCustom';
import { supabaseAnon } from '../../supabaseConfig';


const FormItem = Form.Item;

@observer
class Nodos extends Component {
    state = {
        visibleCreateModal: false,
        visibleModifyModal: false,
        nodes: [], // Inicializa nodes con un arreglo vacío
        selectedNode: null,
        loading: true // Agregamos un estado para controlar la carga
    };
    

    componentDidMount() {
        this.fetchNodes();
    }

    fetchNodes = async () => {
        try {
            const { data, error } = await supabaseAnon
                .from('dispositivos')
                .select('*');
            if (error) {
                throw error;
            }
            console.log(data);
            this.setState({ nodes: data, loading: false }); // Cambiamos el estado de loading a false una vez que se han cargado los datos
        } catch (error) {
            console.error('Error al obtener los nodos:', error.message);
        }
    };

    handleCreate = () => {
        this.setState({ visibleCreateModal: true });
    };

    handleCloseCreateModal = () => {
        this.setState({ visibleCreateModal: false });
    };

    handleModify = (node) => {
        console.log('Modificar nodo:', node);
        this.setState({ selectedNode: node, visibleModifyModal: true });
    };

    handleCloseModifyModal = () => {
        this.setState({ visibleModifyModal: false });
    };

    handleSaveChanges = async () => {
        try {
            const { selectedNode } = this.state;
            const { mac, nombre, latitud, longitud } = this.formRef.current.getFieldsValue();
            // Realizar la actualización en la base de datos
            const { data, error } = await supabaseAnon
                .from('dispositivos')
                .update({ mac, nombre, latitud, longitud })
                .eq('id', selectedNode.id);
            if (error) {
                throw error;
            }
            console.log('Datos actualizados:', data);
            // Después de guardar los cambios, cierra el modal de modificación
            this.setState({ visibleModifyModal: false });
            // Actualiza la lista de nodos para reflejar los cambios
            this.fetchNodes();
        } catch (error) {
            console.error('Error al guardar los cambios:', error.message);
        }
    };

    handleConfirmSaveChanges = () => {
        Modal.confirm({
            title: 'Confirmación',
            content: '¿Estás seguro de que deseas guardar los cambios?',
            okText: 'Guardar',
            cancelText: 'Cancelar',
            onOk: this.handleSaveChanges,
        });
    };
    

    handleCreateNode = async () => {
        try {
            const { mac, nombre, latitud, longitud } = this.formCreateRef.current.getFieldsValue();
            // Realizar la creación del nodo en la base de datos
            const { data, error } = await supabaseAnon
                .from('dispositivos')
                .insert([
                    { mac, nombre, latitud, longitud }
                ]);
            if (error) {
                throw error;
            }
            console.log('Nuevo nodo creado:', data);
            // Después de crear el nodo, cierra el modal de creación y actualiza la lista de nodos
            this.setState({ visibleCreateModal: false });
            this.fetchNodes();
        } catch (error) {
            console.error('Error al crear el nodo:', error.message);
        }
    };
    

    render() {
        const { nodes, visibleCreateModal, visibleModifyModal, selectedNode, loading } = this.state;
        const columns = [
            { title: 'ID', dataIndex: 'id', key: 'id' },
            { title: 'Nombre', dataIndex: 'nombre', key: 'nombre' },
            { title: 'MAC', dataIndex: 'mac', key: 'mac' },
            { title: 'Latitud', dataIndex: 'latitud', key: 'latitud' },
            { title: 'Longitud', dataIndex: 'longitud', key: 'longitud' },
            {
                title: 'Acciones',
                key: 'acciones',
                render: (text, record) => (
                    <Button type="primary" onClick={() => this.handleModify(record)}>Modificar</Button>
                ),
            },
        ];

        return (
            <div className="gutter-example">
                <BreadcrumbCustom first="Control de Nodos" />
                <Row gutter={16}>
                    <Col className="gutter-row" span={24}>
                        <div className="gutter-box">
                            <Card bordered={false}>
                                <Button type="primary" onClick={this.handleCreate}>Crear Nodo</Button>
                                {loading ? (
                                    <Spin tip="Cargando datos...">
                                        <Table dataSource={nodes} columns={columns} />
                                    </Spin>
                                ) : (
                                    <Table dataSource={nodes} columns={columns} rowKey="id" />
                                )}
                            </Card>
                        </div>
                    </Col>
                </Row>
                <Modal
                    title="Modificar Nodo"
                    visible={visibleModifyModal}
                    onCancel={this.handleCloseModifyModal}
                    footer={[
                        <Button key="cancel" onClick={this.handleCloseModifyModal}>Cancelar</Button>,
                        <Button key="save" type="primary" onClick={this.handleConfirmSaveChanges}>Guardar</Button>,
                    ]}
                >
                    {/* Formulario para modificar el nodo */}
                    {selectedNode && (
                        <Form ref={this.formRef}>
                            <FormItem label="MAC" name="mac">
                                <Input defaultValue={selectedNode.mac} />
                            </FormItem>
                            <FormItem label="Nombre" name="nombre">
                                <Input defaultValue={selectedNode.nombre} />
                            </FormItem>
                            <FormItem label="Latitud" name="latitud">
                                <Input defaultValue={selectedNode.latitud} />
                            </FormItem>
                            <FormItem label="Longitud" name="longitud">
                                <Input defaultValue={selectedNode.longitud} />
                            </FormItem>
                        </Form>
                    )}
                </Modal>
                <Modal
    title="Crear Nodo"
    visible={visibleCreateModal}
    onCancel={this.handleCloseCreateModal}
    okText="Guardar"
    cancelText="Cancelar"
    onOk={this.handleCreateNode}
>
    {/* Formulario para crear un nuevo nodo */}
    <Form ref={this.formCreateRef}>
        <FormItem label="MAC" name="mac">
            <Input />
        </FormItem>
        <FormItem label="Nombre" name="nombre">
            <Input />
        </FormItem>
        <FormItem label="Latitud" name="latitud">
            <Input />
        </FormItem>
        <FormItem label="Longitud" name="longitud">
            <Input />
        </FormItem>
    </Form>
</Modal>

            </div>
        );
    }
}

export default Nodos;
