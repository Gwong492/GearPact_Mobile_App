import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  TrendingUp,
  Clock,
  CheckCircle,
  DollarSign,
  Calendar,
} from "lucide-react-native";

const { width } = Dimensions.get("window");

const mockStats = {
  total: 156,
  pending: 23,
  approved: 98,
  rejected: 12,
  avgProcessingTime: "3.2 days",
  approvalRate: "89%",
  totalCost: "$245,680",
};

const mockClaimsByStatus = [
  { label: "Approved", value: 98, color: "rgb(34, 197, 94)", percentage: 63 },
  { label: "Pending", value: 23, color: "rgb(234, 179, 8)", percentage: 15 },
  {
    label: "Under Review",
    value: 23,
    color: "rgb(59, 130, 246)",
    percentage: 15,
  },
  { label: "Rejected", value: 12, color: "rgb(239, 68, 68)", percentage: 7 },
];

const mockMonthlyTrends = [
  { month: "Jan", claims: 12, cost: 18500 },
  { month: "Feb", claims: 15, cost: 22300 },
  { month: "Mar", claims: 18, cost: 28900 },
  { month: "Apr", claims: 14, cost: 21200 },
  { month: "May", claims: 22, cost: 35600 },
  { month: "Jun", claims: 19, cost: 29800 },
];

type TimePeriod = "7d" | "30d" | "90d" | "all";

export default function AnalyticsScreen() {
  const [selectedPeriod, setSelectedPeriod] = useState<TimePeriod>("30d");

  const periods: { value: TimePeriod; label: string }[] = [
    { value: "7d", label: "7 Days" },
    { value: "30d", label: "30 Days" },
    { value: "90d", label: "90 Days" },
    { value: "all", label: "All Time" },
  ];

  const maxClaims = Math.max(...mockMonthlyTrends.map((m) => m.claims));

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView contentContainerStyle={{ paddingBottom: 128 }}>
        {/* Header */}
        <View className="p-6">
          <Text className="text-foreground text-2xl font-bold">Analytics</Text>
          <Text className="text-muted-foreground text-sm mt-1">
            Claims insights & trends
          </Text>
        </View>

        {/* Time Period Filter */}
        <View className="px-6 mb-6">
          <View className="flex-row gap-2">
            {periods.map((period) => (
              <TouchableOpacity
                key={period.value}
                onPress={() => setSelectedPeriod(period.value)}
                className="flex-1"
              >
                <View
                  className={`py-2 px-3 rounded-lg border ${
                    selectedPeriod === period.value
                      ? "bg-primary border-primary"
                      : "bg-card border-border"
                  }`}
                >
                  <Text
                    className={`text-center text-sm font-medium ${
                      selectedPeriod === period.value
                        ? "text-primary-foreground"
                        : "text-foreground"
                    }`}
                  >
                    {period.label}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Key Metrics */}
        <View className="px-6 mb-6">
          <View className="flex-row gap-4 mb-4">
            <View className="flex-1 bg-card border border-border rounded-lg p-4">
              <TrendingUp className="text-primary mb-2" size={24} />
              <Text className="text-foreground text-2xl font-bold">
                {mockStats.total}
              </Text>
              <Text className="text-muted-foreground text-sm">
                Total Claims
              </Text>
            </View>
            <View className="flex-1 bg-card border border-border rounded-lg p-4">
              <Clock className="text-blue-500 mb-2" size={24} />
              <Text className="text-foreground text-2xl font-bold">
                {mockStats.avgProcessingTime}
              </Text>
              <Text className="text-muted-foreground text-sm">Avg. Time</Text>
            </View>
          </View>

          <View className="flex-row gap-4">
            <View className="flex-1 bg-card border border-border rounded-lg p-4">
              <CheckCircle className="text-green-500 mb-2" size={24} />
              <Text className="text-foreground text-2xl font-bold">
                {mockStats.approvalRate}
              </Text>
              <Text className="text-muted-foreground text-sm">
                Approval Rate
              </Text>
            </View>
            <View className="flex-1 bg-card border border-border rounded-lg p-4">
              <DollarSign className="text-yellow-500 mb-2" size={24} />
              <Text className="text-foreground text-2xl font-bold">
                {mockStats.totalCost}
              </Text>
              <Text className="text-muted-foreground text-sm">Total Cost</Text>
            </View>
          </View>
        </View>

        {/* Claims by Status */}
        <View className="px-6 mb-6">
          <Text className="text-foreground text-lg font-bold mb-4">
            Claims by Status
          </Text>
          <View className="bg-card border border-border rounded-lg p-4">
            {mockClaimsByStatus.map((item, index) => (
              <View key={item.label} className={index > 0 ? "mt-4" : ""}>
                <View className="flex-row justify-between items-center mb-2">
                  <View className="flex-row items-center gap-2">
                    <View
                      style={{ backgroundColor: item.color }}
                      className="w-3 h-3 rounded-full"
                    />
                    <Text className="text-foreground font-medium">
                      {item.label}
                    </Text>
                  </View>
                  <Text className="text-foreground font-bold">
                    {item.value}
                  </Text>
                </View>
                <View className="h-2 bg-muted rounded-full overflow-hidden">
                  <View
                    style={{
                      width: `${item.percentage}%`,
                      backgroundColor: item.color,
                    }}
                    className="h-full"
                  />
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Monthly Trends */}
        <View className="px-6 mb-6">
          <Text className="text-foreground text-lg font-bold mb-4">
            Monthly Claims Trend
          </Text>
          <View className="bg-card border border-border rounded-lg p-4">
            <View
              className="flex-row items-end justify-between"
              style={{ height: 200 }}
            >
              {mockMonthlyTrends.map((item) => {
                const barHeight = (item.claims / maxClaims) * 160;
                return (
                  <View key={item.month} className="items-center flex-1">
                    <Text className="text-foreground text-xs font-bold mb-1">
                      {item.claims}
                    </Text>
                    <View
                      style={{ height: barHeight }}
                      className="bg-primary rounded-t w-12"
                    />
                    <Text className="text-muted-foreground text-sm mt-2">
                      {item.month}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
