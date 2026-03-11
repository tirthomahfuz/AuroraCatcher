"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, ReferenceLine } from "recharts";
import { format, parseISO } from "date-fns";

export interface ChartDataPoint {
    time: string;
    kp: number;
}

interface ForecastChartProps {
    data: ChartDataPoint[];
}

export function ForecastChart({ data }: ForecastChartProps) {
    return (
        <Card className="col-span-1 md:col-span-2 lg:col-span-3">
            <CardHeader>
                <CardTitle>Forecast Timeline</CardTitle>
                <CardDescription>Predicted KP index over the next 72 hours</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="h-[300px] w-full mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorKp" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.4} />
                                    <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis
                                dataKey="time"
                                tickFormatter={(value) => format(parseISO(value), "HH:mm")}
                                stroke="var(--color-muted-foreground)"
                                fontSize={12}
                                tickMargin={10}
                                minTickGap={30}
                            />
                            <YAxis
                                domain={[0, 9]}
                                ticks={[0, 3, 5, 7, 9]}
                                stroke="var(--color-muted-foreground)"
                                fontSize={12}
                                tickFormatter={(value) => `KP ${value}`}
                                width={50}
                            />
                            <Tooltip
                                contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', borderColor: 'rgba(255, 255, 255, 0.1)', borderRadius: '8px' }}
                                itemStyle={{ color: 'var(--color-foreground)' }}
                                labelFormatter={(label) => format(parseISO(label), "MMM d, h:mm a")}
                                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                formatter={(value: any) => [`KP ${Number(value).toFixed(1)}`, 'Geomagnetic Activity']}
                            />
                            <ReferenceLine y={5} stroke="var(--color-secondary)" strokeDasharray="3 3" opacity={0.5} />
                            <Area
                                type="monotone"
                                dataKey="kp"
                                stroke="var(--color-primary)"
                                fillOpacity={1}
                                fill="url(#colorKp)"
                                strokeWidth={2}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
