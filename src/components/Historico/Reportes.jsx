import React, { Component } from 'react';
import { observer } from 'mobx-react';
import { Card, Row, Col, DatePicker, Select, Button, Table } from 'antd';
import BreadcrumbCustom from '../BreadcrumbCustom';
import { supabaseAnon } from '../../supabaseConfig';

const { RangePicker } = DatePicker;
const { Option } = Select;

@observer
class Reportes extends Component {
    state = {
        loading: false,
        nodes: [],
        selectedNode: null,
        startDate: null,
        endDate: null,
        historialData: [],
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
            this.setState({ nodes: data });
        } catch (error) {
            console.error('Error al obtener los nodos:', error.message);
        }
    };

    handleNodeChange = (value) => {
        this.setState({ selectedNode: value });
    };

    handleDateChange = (dates) => {
        this.setState({ startDate: dates[0], endDate: dates[1] });
    };

    fetchData = async () => {
        const { selectedNode, startDate, endDate } = this.state;
        if (!selectedNode || !startDate || !endDate) {
            console.error('Debes seleccionar un nodo y un rango de fechas.');
            return;
        }
    
        try {
            this.setState({ loading: true });
            // Convertir las fechas al formato ISO 8601
            const startDateISO = startDate.toISOString();
            const endDateISO = endDate.toISOString();
    
            // Lógica para obtener el historial de lecturas
            const { data, error } = await supabaseAnon
                .from('lecturas')
                .select('id, dispositivo_id, fecha_registro, temperatura, humedad, caudal')
                .eq('dispositivo_id', selectedNode)
                .gte('fecha_registro', startDateISO)
                .lte('fecha_registro', endDateISO);
            if (error) {
                throw error;
            }
            this.setState({ historialData: data });
        } catch (error) {
            console.error('Error al obtener el historial de lecturas:', error.message);
        } finally {
            this.setState({ loading: false });
        }
    };
    
    render() {
        const { loading, nodes, selectedNode, startDate, endDate, historialData } = this.state;

        const columns = [
            {
                title: 'ID',
                dataIndex: 'id',
                key: 'id',
            },
            {
                title: 'ID del Dispositivo',
                dataIndex: 'dispositivo_id',
                key: 'dispositivo_id',
            },
            {
                title: 'Fecha de Registro',
                dataIndex: 'fecha_registro',
                key: 'fecha_registro',
            },
            {
                title: 'Temperatura',
                dataIndex: 'temperatura',
                key: 'temperatura',
            },
            {
                title: 'Humedad',
                dataIndex: 'humedad',
                key: 'humedad',
            },
            {
                title: 'Caudal',
                dataIndex: 'caudal',
                key: 'caudal',
            },
        ];

        return (
            <div className="gutter-example">
                <BreadcrumbCustom first="Reportes" />
                <Row gutter={16}>
                    <Col className="gutter-row" span={24}>
                        <div className="gutter-box">
                            <Card bordered={false}>
                                <Row gutter={16} style={{ marginBottom: '16px' }}>
                                    <Col span={6}>
                                        <Select
                                            placeholder="Seleccionar nodo"
                                            style={{ width: '100%' }}
                                            onChange={this.handleNodeChange}
                                            value={selectedNode}
                                        >
                                            {nodes.map((node) => (
                                                <Option key={node.id} value={node.id}>
                                                    {node.nombre}
                                                </Option>
                                            ))}
                                        </Select>
                                    </Col>
                                    <Col span={6}>
                                    <RangePicker
    style={{ width: '100%' }}
    onChange={this.handleDateChange}
    value={[startDate, endDate]}
    placeholder={['Fecha inicial', 'Fecha final']} // Texto predeterminado en español
    locale={{ lang: { placeholder: 'Seleccionar fecha' }, calendar: { lang: { locale: 'es_ES' } } }} // Idioma del calendario en español
/>


                                    </Col>
                                    <Col span={6}>
                                        <Button type="primary" onClick={this.fetchData}>Obtener Historial</Button>
                                    </Col>
                                </Row>
                                <Table
                                    dataSource={historialData}
                                    columns={columns}
                                    loading={loading}
                                    bordered
                                    scroll={{ x: true }}
                                    rowKey="id" // Utiliza el identificador único como clave de fila
                                    locale={{ emptyText: 'No hay datos disponibles' }} // Texto cuando no hay datos
                                />
                            </Card>
                        </div>
                    </Col>
                </Row>
            </div>
        );
    }
}

export default Reportes;
