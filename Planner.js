
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const Planner = () => {
    const [studyPlan, setStudyPlan] = useState([
        { id: 1, title: 'เขียนสรุปวิชา Mobile Application', completed: true },
        { id: 2, title: 'เขียนสรุปวิชา Introduction to Data Science', completed: false },
        { id: 3, title: 'เขียนสรุปวิชา Introduction to system Security', completed: false },
    ]);

    const activities = [
        { id: 1, name: 'ปิงปอง', time: '16.30-18.30', icon: 'tennisball-outline', color: '#EF5350' }, // Red-ish
        { id: 2, name: 'ฟุตบอล', time: '19.30-20.30', icon: 'football-outline', color: '#424242' }, // Dark
    ];

    const toggleTask = (id) => {
        setStudyPlan(studyPlan.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.title}>แผนการอ่านหนังสือ</Text>
                <TouchableOpacity>
                    <Text style={styles.addText}>+ เพิ่มงาน</Text>
                </TouchableOpacity>
            </View>

            {/* Study Plan List */}
            <View style={styles.section}>
                {studyPlan.map(task => (
                    <TouchableOpacity
                        key={task.id}
                        style={styles.taskCard}
                        onPress={() => toggleTask(task.id)}
                    >
                        <Ionicons
                            name={task.completed ? "checkmark-circle" : "ellipse-outline"}
                            size={24}
                            color={task.completed ? "#006D6D" : "#CCC"}
                        />
                        <Text style={[styles.taskText, task.completed && styles.taskCompleted]}>
                            {task.title}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Activities Section */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>กิจกรรมนอกหลักสูตร</Text>
                <View style={styles.activitiesContainer}>
                    {activities.map(activity => (
                        <View key={activity.id} style={styles.activityCard}>
                            <View style={[styles.iconBox, { backgroundColor: activity.color + '20' }]}>
                                <Ionicons name={activity.icon} size={30} color={activity.color} />
                            </View>
                            <Text style={styles.activityName}>{activity.name}</Text>
                            <Text style={styles.activityTime}>{activity.time}</Text>
                        </View>
                    ))}
                </View>
            </View>

            {/* Add Button */}
            <TouchableOpacity style={styles.fab}>
                <Ionicons name="add" size={30} color="#fff" />
            </TouchableOpacity>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F7FA',
        paddingTop: 50,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#000',
    },
    addText: {
        fontSize: 16,
        color: '#006D6D',
        fontWeight: 'bold',
    },
    section: {
        paddingHorizontal: 20,
        marginBottom: 30,
    },
    taskCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 12,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    taskText: {
        fontSize: 16,
        color: '#333',
        marginLeft: 15,
        flex: 1,
    },
    taskCompleted: {
        textDecorationLine: 'line-through',
        color: '#888',
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 15,
    },
    activitiesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    activityCard: {
        width: '48%',
        backgroundColor: '#E3E8EF', // Light gray/blue
        borderRadius: 20,
        padding: 20,
        marginBottom: 15,
        alignItems: 'center', // Centered content as per design
    },
    iconBox: {
        width: 50,
        height: 50,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
        alignSelf: 'flex-start', // Icon actually looks left-aligned in typical cards, but let's center for now or match design if I recall key UX. The screenshot had left aligned icon in a box.
    },
    activityName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 5,
        alignSelf: 'flex-start',
    },
    activityTime: {
        fontSize: 14,
        color: '#666',
        alignSelf: 'flex-start',
    },
    fab: {
        position: 'absolute',
        bottom: 90,
        right: 20,
        backgroundColor: '#006D6D',
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
    },
});

export default Planner;
