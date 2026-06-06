import { useState } from 'react';

function CreateOrder() {
    const [form, setForm] = useState({
        senderCity: '',
        senderAddress: '',
        receiverCity: '',
        receiverAddress: '',
        weight: '',
        pickupDate: ''
    });
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');

        
        const orderToSend = {
            senderCity: form.senderCity,
            senderAddress: form.senderAddress,
            receiverCity: form.receiverCity,
            receiverAddress: form.receiverAddress,
            weight: parseFloat(form.weight),
            pickupDate: form.pickupDate 
        };

        try {
            const response = await fetch('/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderToSend)
            });
            if (response.ok) {
                const data = await response.json();
                setMessage(`Заказ №${data.id} успешно создан!`);
                setForm({ senderCity: '', senderAddress: '', receiverCity: '', receiverAddress: '', weight: '', pickupDate: '' });
            } else {
                const errorText = await response.text();
                setMessage(`Ошибка: ${errorText}`);
            }
        } catch (err) {
            setMessage(`Сетевая ошибка: ${err.message}`);
        }
    };

    return (
        <div>
            <h2>Новый заказ</h2>
            {message && <p style={{ color: message.startsWith('Ошибка') ? 'red' : 'green' }}>{message}</p>}
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Город отправителя:</label><br/>
                    <input name="senderCity" value={form.senderCity} onChange={handleChange} required />
                </div>
                <div>
                    <label>Адрес отправителя:</label><br/>
                    <input name="senderAddress" value={form.senderAddress} onChange={handleChange} required />
                </div>
                <div>
                    <label>Город получателя:</label><br/>
                    <input name="receiverCity" value={form.receiverCity} onChange={handleChange} required />
                </div>
                <div>
                    <label>Адрес получателя:</label><br/>
                    <input name="receiverAddress" value={form.receiverAddress} onChange={handleChange} required />
                </div>
                <div>
                    <label>Вес груза (кг):</label><br/>
                    <input name="weight" type="number" step="0.1" min="0.1" value={form.weight} onChange={handleChange} required />
                </div>
                <div>
                    <label>Дата забора груза:</label><br/>
                    <input name="pickupDate" type="date"
                        value={form.pickupDate} onChange={handleChange} required 
                        min={new Date().toISOString().split('T')[0]} />
                </div>
                <button type="submit" style={{ marginTop: '10px' }}>Создать заказ</button>
            </form>
        </div>
    );
}

export default CreateOrder;