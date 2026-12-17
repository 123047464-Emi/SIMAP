
import {Line,XAxis,YAxis,CartesianGrid,Tooltip,Legend,LineChart,ResponsiveContainer} from 'recharts';

interface DatoComportamiento {ciclo: string; valor: number;}

interface ComportamientoProps {
    datos: DatoComportamiento[];
}

export default function Comportamiento({
    datos,
}: ComportamientoProps) {

    return (
        <div className="grafica-comportamiento">

            {datos.length > 0 ? (
                <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={datos}>

                        <CartesianGrid strokeDasharray="3 3" />

                        <XAxis
                            dataKey="ciclo"
                            label={{
                                value: 'Ciclo',
                                position: 'insideBottom',
                                offset: -5
                            }}
                        />

                        <YAxis />

                        <Tooltip />
                        <Legend />

                        <Line
                            type="monotone"
                            dataKey="valor"
                            stroke="#3b82f6"
                            strokeWidth={2}
                            dot={false}
                            isAnimationActive={false}
                        />

                    </LineChart>
                </ResponsiveContainer>
            ) : (
                <p>
                    Esperando...
                </p>
            )}

        </div>
    );
}
