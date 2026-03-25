<template>
  <ChartContainer :config="chartConfig" class="max-h-75 w-full">
    <VisXYContainer :data="chartData" :y-domain="[0, 1000]">
      <VisArea :x="(d: Data) => d.week" :y="(d: Data) =>d.clicks" :color="chartConfig.clicks.color" :opacity="0.15" />
      <VisArea :x="(d: Data) => d.week" :y="(d: Data) =>d.uniques" :color="chartConfig.uniques.color" :opacity="0.1" />
      <VisLine
        :x="(d: Data) => d.week"
        :y="[(d: Data) => d.clicks, (d: Data) => d.uniques]"
        :color="(d: Data, i: number) => [chartConfig.clicks.color, chartConfig.uniques.color][i]"
        :line-width="1"
        :attributes="(d: Data, i: number)=>i===0?{fillOpacity:0.15}:{fillOpacity:0.1}"
      />
      <VisAxis
        type="x"
        :x="(d: Data) => d.week"
        :tick-line="false"
        :domain-line="false"
        :grid-line="false"
        :num-ticks="6"
        :tick-format="(d: number, index: number) => {
              return chartData[index]?.weekLabel.slice(0, 3)
            }"
      />
      <VisAxis type="y" :num-ticks="5" :tick-line="false" :domain-line="false" />
      <ChartTooltip />
      <ChartCrosshair
        :template="componentToString(chartConfig, ChartTooltipContent, { labelKey: 'weekLabel' })"
        :color="(d: Data, i: number) => [chartConfig.clicks.color, chartConfig.uniques.color][i % 2]"
      />
    </VisXYContainer>
  </ChartContainer>
</template>

<script setup lang="ts">
import type { ChartConfig } from "@/components/ui/chart";
import { VisArea, VisAxis, VisLine, VisXYContainer } from "@unovis/vue";
import { ChartContainer, ChartCrosshair, ChartTooltip, ChartTooltipContent, componentToString } from "@/components/ui/chart";
const chartData = [
  { week: 1, weekLabel: "January", clicks: 300, uniques: 160 },
  { week: 2, weekLabel: "February", clicks: Math.floor(Math.random() * 900) + 100, uniques: Math.floor(Math.random() * 700) + 80 },
  { week: 3, weekLabel: "March", clicks: Math.floor(Math.random() * 900) + 100, uniques: Math.floor(Math.random() * 700) + 80 },
  { week: 4, weekLabel: "April", clicks: Math.floor(Math.random() * 900) + 100, uniques: Math.floor(Math.random() * 700) + 80 },
  { week: 5, weekLabel: "May", clicks: Math.floor(Math.random() * 900) + 100, uniques: Math.floor(Math.random() * 700) + 80 },
  { week: 6, weekLabel: "June", clicks: Math.floor(Math.random() * 900) + 100, uniques: Math.floor(Math.random() * 700) + 80 },
];

type Data = (typeof chartData)[number];

const chartConfig = {
  clicks: {
    label: "Clicks",
    color: "var(--primary)",
  },
  uniques: {
    label: "Uniques",
    color: "var(--primary)",
  },
} satisfies ChartConfig;
</script>

<style scoped></style>
