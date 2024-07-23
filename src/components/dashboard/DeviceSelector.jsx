import React, { useState, useEffect } from 'react';
import { Select } from 'antd';
import { supabaseAnon } from '../../supabaseConfig'; // Importa el cliente de Supabase

const { Option } = Select;

const DeviceSelector = () => {
    const [devices, setDevices] = useState([]);
    const [selectedDevice, setSelectedDevice] = useState(null);

    useEffect(() => {
        fetchData(); // Obtener datos inicialmente al montar el componente
    }, []);

    async function fetchData() {
        try {
            const { data, error } = await supabaseAnon
                .from('dispositivos')
                .select('id, nombre')
                .order('nombre', { ascending: true });

            if (error) {
                throw error;
            }

            setDevices(data);
            setSelectedDevice(data[0]?.id); // Establece el primer dispositivo como seleccionado por defecto
        } catch (error) {
            console.error('Error al obtener los dispositivos:', error.message);
        }
    }

    function handleDeviceChange(value) {
        setSelectedDevice(value);
    }

    return (
        <Select value={selectedDevice} onChange={handleDeviceChange}>
            {devices.map(device => (
                <Option key={device.id} value={device.id}>{device.nombre}</Option>
            ))}
        </Select>
    );
};

export default DeviceSelector;
