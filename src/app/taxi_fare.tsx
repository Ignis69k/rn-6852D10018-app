import React, { useState } from 'react';
import { Alert, Image, KeyboardAvoidingView, Platform, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TaxiFare() {
    const [distance, setDistance] = useState('');
    const [time, setTime] = useState('');
    const [fare, setFare] = useState('0.00');

    const calculateFare = () => {
        if (!distance || isNaN(Number(distance)) || Number(distance) < 0) {
            Alert.alert('ข้อมูลไม่ถูกต้อง', 'กรุณากรอกระยะทาง (กิโลเมตร) ให้ถูกต้อง');
            return;
        }

        if (time && (isNaN(Number(time)) || Number(time) < 0)) {
            Alert.alert('ข้อมูลไม่ถูกต้อง', 'กรุณากรอกเวลารถติด (นาที) ให้ถูกต้อง');
            return;
        }

        const dist = parseFloat(distance);
        const t = time ? parseFloat(time) : 0;

        if (dist === 0 && t === 0) {
            setFare('0.00');
            return;
        }

        let totalFare = 0;

        if (dist > 0) {
            // First km
            totalFare += 35;
            let remainingDist = dist - 1;

            if (remainingDist > 0) {
                // km 2 - 10 (next 9 kms)
                const d = Math.min(remainingDist, 9);
                totalFare += d * 6.50;
                remainingDist -= d;
            }
            if (remainingDist > 0) {
                // km 11 - 20 (next 10 kms)
                const d = Math.min(remainingDist, 10);
                totalFare += d * 7.00;
                remainingDist -= d;
            }
            if (remainingDist > 0) {
                // km 21 - 40 (next 20 kms)
                const d = Math.min(remainingDist, 20);
                totalFare += d * 8.00;
                remainingDist -= d;
            }
            if (remainingDist > 0) {
                // km 41 - 60 (next 20 kms)
                const d = Math.min(remainingDist, 20);
                totalFare += d * 8.50;
                remainingDist -= d;
            }
            if (remainingDist > 0) {
                // km 61 - 80 (next 20 kms)
                const d = Math.min(remainingDist, 20);
                totalFare += d * 9.00;
                remainingDist -= d;
            }
            if (remainingDist > 0) {
                // km 81+
                totalFare += remainingDist * 10.50;
            }
        }

        // Add traffic time cost (3 THB per minute)
        totalFare += t * 3;

        // Taxi fare typically rounds up to odd numbers or uses Math.ceil, but simple fixed 2 decimals is good here unless specified.
        setFare(totalFare.toFixed(2));
    };

    const reset = () => {
        setDistance('');
        setTime('');
        setFare('0.00');
    };

    return (
        <SafeAreaView style={styles.safeArea} edges={['top']}>
            <StatusBar barStyle="dark-content" backgroundColor="#ff07ffff" />

            <View style={styles.header}>
                <Text style={styles.headerText}>Taxi Fare</Text>
            </View>

            <KeyboardAvoidingView
                style={styles.keyboardView}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <ScrollView contentContainerStyle={styles.container} bounces={false}>

                    <Image
                        source={require('@/assets/images/taxi.png')}
                        style={styles.taxiImage}
                        resizeMode="contain"
                    />

                    <Text style={styles.title}>คำนวณค่าโดยสารแท็กซี่</Text>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>ระยะทาง (กิโลเมตร) 🛣️</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="กรุณากรอกระยะทาง"
                            placeholderTextColor="#9CA3AF"
                            keyboardType="numeric"
                            value={distance}
                            onChangeText={setDistance}
                        />
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>เวลารถติด (นาที) ⏰</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="กรุณากรอกเวลารถติด"
                            placeholderTextColor="#9CA3AF"
                            keyboardType="numeric"
                            value={time}
                            onChangeText={setTime}
                        />
                    </View>

                    <TouchableOpacity style={styles.calcButton} onPress={calculateFare} activeOpacity={0.8}>
                        <Text style={styles.calcButtonText}>คำนวณค่าโดยสาร</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.cancelButton} onPress={reset} activeOpacity={0.8}>
                        <Text style={styles.cancelButtonText}>ยกเลิก</Text>
                    </TouchableOpacity>

                    <View style={styles.resultContainer}>
                        <Text style={styles.resultLabel}>ค่าโดยสารแท็กซี่</Text>
                        <Text style={styles.resultValue}>{fare}</Text>
                        <Text style={styles.resultUnit}>บาท</Text>
                    </View>

                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#d9ff00cb', // Match header color so the status bar area blends
    },
    keyboardView: {
        flex: 1,
        backgroundColor: '#FDF8FE', // Background of the rest of the app
    },
    header: {
        backgroundColor: '#FFC107',
        paddingVertical: 16,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        zIndex: 10,
    },
    headerText: {
        color: '#FFF',
        fontSize: 20,
        fontFamily: 'Krub_700Bold',
    },
    container: {
        padding: 24,
        alignItems: 'center',
        backgroundColor: '#FDF8FE',
        flexGrow: 1,
    },
    taxiImage: {
        width: 200,
        height: 140,
        marginBottom: 20,
        marginTop: 10,
    },
    title: {
        fontSize: 24,
        fontFamily: 'Krub_700Bold',
        color: '#1F2937',
        marginBottom: 30,
    },
    inputGroup: {
        width: '100%',
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        fontFamily: 'Krub_700Bold',
        color: '#374151',
        marginBottom: 8,
    },
    input: {
        backgroundColor: '#FFF',
        borderWidth: 1,
        borderColor: '#D1D5DB',
        borderRadius: 8,
        padding: 14,
        fontSize: 16,
        fontFamily: 'Krub_400Regular',
        color: '#1F2937',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    calcButton: {
        backgroundColor: '#FFC107',
        width: '100%',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 12,
        shadowColor: '#F59E0B',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 4,
    },
    calcButtonText: {
        color: '#FFF',
        fontSize: 18,
        fontFamily: 'Krub_700Bold',
    },
    cancelButton: {
        backgroundColor: '#9CA3AF',
        width: '100%',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 30,
        shadowColor: '#6B7280',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 2,
    },
    cancelButtonText: {
        color: '#FFF',
        fontSize: 18,
        fontFamily: 'Krub_700Bold',
    },
    resultContainer: {
        backgroundColor: '#FEF3C7',
        width: '100%',
        padding: 24,
        borderRadius: 12,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#FDE68A',
    },
    resultLabel: {
        fontSize: 18,
        fontFamily: 'Krub_400Regular',
        color: '#4B5563',
        marginBottom: 10,
    },
    resultValue: {
        fontSize: 56,
        fontFamily: 'Krub_700Bold',
        color: '#EF4444',
        marginBottom: 10,
    },
    resultUnit: {
        fontSize: 18,
        fontFamily: 'Krub_400Regular',
        color: '#4B5563',
    },
});