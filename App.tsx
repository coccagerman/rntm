import { StatusBar } from 'expo-status-bar'
import { SafeAreaView, StyleSheet, Text, View } from 'react-native'

import TaskInput from './src/components/TaskInput'
import TaskList from './src/components/TaskList'
import { useTaskManager } from './src/hooks/useTaskManager'

export default function App() {
    const { tasks, addTask, toggleTaskCompletion, deleteTask } = useTaskManager()

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar style='light' />
            <View style={styles.container}>
                <View style={styles.bgOrbTop} />
                <View style={styles.bgOrbBottom} />

                <View style={styles.headerCard}>
                    <Text style={styles.title}>Task Manager</Text>
                    <Text style={styles.subtitle}>Add, complete, and delete your tasks</Text>
                    <TaskInput onAddTask={addTask} />
                </View>

                <View style={styles.listWrapper}>
                    <TaskList tasks={tasks} onToggleTask={toggleTaskCompletion} onDeleteTask={deleteTask} />
                </View>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#eef3f9',
        overflow: 'hidden'
    },
    container: {
        flex: 1,
        paddingHorizontal: 16,
        paddingTop: 12,
        overflow: 'hidden'
    },
    bgOrbTop: {
        position: 'absolute',
        width: 240,
        height: 240,
        borderRadius: 140,
        backgroundColor: '#0b4f6c22',
        top: -80,
        right: -80
    },
    bgOrbBottom: {
        position: 'absolute',
        width: 220,
        height: 220,
        borderRadius: 120,
        backgroundColor: '#14b8a615',
        bottom: -70,
        left: -80
    },
    headerCard: {
        borderRadius: 24,
        paddingHorizontal: 22,
        paddingTop: 24,
        paddingBottom: 20,
        marginBottom: 14,
        backgroundColor: '#0f1f3d',
        shadowColor: '#0b1120',
        shadowOffset: { width: 0, height: 14 },
        shadowOpacity: 0.22,
        shadowRadius: 24,
        elevation: 10
    },
    title: {
        fontSize: 38,
        fontWeight: '800',
        color: '#f8fafc',
        marginBottom: 6
    },
    subtitle: {
        fontSize: 17,
        color: '#c7d2fe',
        marginBottom: 18
    },
    listWrapper: {
        flex: 1,
        width: '100%',
        borderRadius: 24,
        backgroundColor: '#f8fbff',
        padding: 12,
        shadowColor: '#1e293b',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 14,
        elevation: 5
    }
})
