<script setup lang="ts">
import type { ChartConfig } from "@/components/ui/chart";

import { VisAxis, VisGroupedBar, VisXYContainer } from "@unovis/vue";
import { TrendingUp } from "lucide-vue-next";

import { ChartContainer, ChartCrosshair, ChartTooltip, ChartTooltipContent, componentToString } from "@/components/ui/chart";
 

const chartData = [
  {
    name: "01",
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: "02",
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: "03",
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: "04",
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: "05",
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: "06",
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: "07",
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: "08",
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: "09",
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: "10",
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: "11",
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: "12",
    total: Math.floor(Math.random() * 5000) + 1000,
  },
];
type Data = (typeof chartData)[number];

const chartConfig = {
  total: {
    label: "Total",
    color: "var(--primary)",
  },
} satisfies ChartConfig;
</script>

<template>
  <ChartContainer :config="chartConfig">
    <VisXYContainer :data="chartData" height="350">
      <VisGroupedBar
        :x="(d: Data) => d.name"
        :y="(d: Data) => d.total"
        :color="chartConfig.total.color"
        :rounded-corners="4"
        bar-padding="0.15"
        group-padding="0"
      />
      <VisAxis
        type="x"
        :x="(d: Data) => d.name"
        :tick-line="false"
        :domain-line="false"
        :grid-line="false"
        :num-ticks="6"
        :tick-format="(d: number) => {
              const date = new Date(d)
              return date.toLocaleDateString('en-US', {
                month: 'short',
              })
            }"
        :tick-values="chartData.map((d) => d.name)"
      />
      <VisAxis type="y" :num-ticks="3" :tick-line="false" :domain-line="false" />
      <ChartTooltip />
      <ChartCrosshair :template="componentToString(chartConfig, ChartTooltipContent, { indicator: 'dashed', hideLabel: true })" color="#0000" />
    </VisXYContainer>
  </ChartContainer>
</template>
