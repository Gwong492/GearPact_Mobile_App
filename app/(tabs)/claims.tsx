import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, RefreshControl, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Clock, CheckCircle, XCircle, AlertCircle, ChevronRight } from 'lucide-react-native';

type ClaimStatus = 'pending' | 'approved' | 'rejected' | 'under_review';

interface Claim {
  id: string;
  claimNumber: string;
  vehicleInfo: string;
  customerName: string;
  status: ClaimStatus;
  amount: number;
  dateSubmitted: string;
  thumbnail?: string;
}

const MOCK_CLAIMS: Claim[] = [
  {
    id: '1',
    claimNumber: 'CLM-2024-001',
    vehicleInfo: '2019 Honda Accord',
    customerName: 'John Smith',
    status: 'approved',
    amount: 1250.00,
    dateSubmitted: '2024-01-15',
    thumbnail: 'https://images.unsplash.com/photo-1517340073101-289191978ae8?w=900&auto=format&fit=crop&q=60',
  },
  {
    id: '2',
    claimNumber: 'CLM-2024-002',
    vehicleInfo: '2021 Toyota Camry',
    customerName: 'Sarah Johnson',
    status: 'pending',
    amount: 875.50,
    dateSubmitted: '2024-01-16',
    thumbnail: 'https://images.unsplash.com/photo-1729179666011-38d13280b92f?w=900&auto=format&fit=crop&q=60',
  },
  {
    id: '3',
    claimNumber: 'CLM-2024-003',
    vehicleInfo: '2018 Ford F-150',
    customerName: 'Mike Davis',
    status: 'under_review',
    amount: 2100.00,
    dateSubmitted: '2024-01-17',
    thumbnail: 'https://images.unsplash.com/photo-1660142107232-e26dd2036dd8?w=900&auto=format&fit=crop&q=60',
  },
  {
    id: '4',
    claimNumber: 'CLM-2024-004',
    vehicleInfo: '2020 Chevrolet Silverado',
    customerName: 'Emily Brown',
    status: 'rejected',
    amount: 450.00,
    dateSubmitted: '2024-01-18',
    thumbnail: 'https://images.unsplash.com/photo-1727189899461-b888a5890287?w=900&auto=format&fit=crop&q=60',
  },
];

const StatusBadge = ({ status }: { status: ClaimStatus }) => {
  const config = {
    pending: { icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-100', label: 'Pending' },
    approved: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100', label: 'Approved' },
    rejected: { icon: XCircle, color: 'text-red-600', bg: 'bg-red-100', label: 'Rejected' },
    under_review: { icon: AlertCircle, color: 'text-blue-600', bg: 'bg-blue-100', label: 'Under Review' },
  };

  const { icon: Icon, color, bg, label } = config[status];

  return (
    <View className={`flex-row items-center gap-1 px-2 py-1 rounded-full ${bg}`}>
      <Icon className={color} size={14} />
      <Text className={`text-xs font-medium ${color}`}>{label}</Text>
    </View>
  );
};

export default function ClaimsScreen() {
  const router = useRouter();
  const [claims, setClaims] = useState<Claim[]>(MOCK_CLAIMS);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setClaims(MOCK_CLAIMS);
      setRefreshing(false);
    }, 1000);
  };

  const renderClaim = ({ item }: { item: Claim }) => (
    <TouchableOpacity
      onPress={() => router.push('/claim-detail')}
      className="bg-card border border-border rounded-lg p-4 mb-3"
    >
      <View className="flex-row gap-3">
        {item.thumbnail && (
          <Image
            source={{ uri: item.thumbnail }}
            className="w-16 h-16 rounded-lg bg-muted"
          />
        )}
        <View className="flex-1">
          <View className="flex-row items-center justify-between mb-1">
            <Text className="text-foreground font-semibold">{item.claimNumber}</Text>
            <StatusBadge status={item.status} />
          </View>
          <Text className="text-foreground font-medium">{item.vehicleInfo}</Text>
          <Text className="text-muted-foreground text-sm">{item.customerName}</Text>
          <View className="flex-row items-center justify-between mt-2">
            <Text className="text-primary font-bold">${item.amount.toFixed(2)}</Text>
            <Text className="text-muted-foreground text-xs">{item.dateSubmitted}</Text>
          </View>
        </View>
        <ChevronRight className="text-muted-foreground" size={20} />
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="p-6 pb-4">
        <Text className="text-foreground text-2xl font-bold">Claims</Text>
        <Text className="text-muted-foreground text-sm mt-1">
          {claims.length} total claims
        </Text>
      </View>
      <FlatList
        data={claims}
        renderItem={renderClaim}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 120 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View className="items-center py-12">
            <Text className="text-muted-foreground">No claims found</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}