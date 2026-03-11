"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, ReferenceLine } from "recharts";
import { format, parseISO } from "date-fns";
import { BarChart3 } from "lucide-react";

export interface ChartDataPoint {
    time: string;
    kp: number;
}

interface ForecastChartProps {
    data: ChartDataPoint[];
}

export function ForecastChart({ data }: ForecastChartProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-primary" />
                    Forecast Timeline
                </CardTitle>
                <CardDescription>Predicted KP index over the next 72 hours. Dashed line marks storm threshold (KP 5).</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="h-[280px] w-full mt-2">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorKp" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.35} />
                                    <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis
                                dataKey="time"
                                tickFormatter={(value) => {
                                    try { return format(parseISO(value), "HH:mm"); }
                                    catch { return format(new Date(value), "HH:mm"); }
                                }}
                                stroke="var(--color-muted-foreground)"
                                fontSize={11}
                                tickMargin={10}
                                minTickGap={40}
                            />
                            <YAxis
                                domain={[0, 9]}
                                ticks={[0, 3, 5, 7, 9]}
                                stroke="var(--color-muted-foreground)"
                                fontSize={11}
                                tickFormatter={(value) => `${value}`}
                                width={30}
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'rgba(15, 23, 42, 0.95)',
                                    borderColor: 'rgba(255, 255, 255, 0.08)',
                                    borderRadius: '10px',
                                    fontSize: '13px',
                                }}
                                itemStyle={{ color: 'var(--color-foreground)' }}
                                labelFormatter={(label) => {
                                    try { return format(parseISO(label), "MMM d, h:mm a"); }
                                    catch { return format(new Date(label), "MMM d, h:mm a"); }
                                }}
                                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                formatter={(value: any) => [`KP ${Number(value).toFixed(1)}`, 'Activity']}
                            />
                            <ReferenceLine y={5} stroke="var(--color-secondary)" strokeDasharray="4 4" opacity={0.4} label={{ value: "Storm", position: "insideTopRight", fill: "var(--color-secondary)", fontSize: 10 }} />
                            <Area
                                type="monotone"
                                dataKey="kp"
                                stroke="var(--color-primary)"
                                fillOpacity={1}
                                fill="url(#colorKp)"
                                strokeWidth={2}
                                animationDuration={800}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
