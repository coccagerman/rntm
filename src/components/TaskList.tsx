import { FlatList, StyleSheet, Text, View } from 'react-native'

import type { Task } from '../types'
import TaskItem from './TaskItem'

interface TaskListProps {
    tasks: Task[]
    onToggleTask: (id: string) => void
    onDeleteTask: (id: string) => void
}

export default function TaskList({ tasks, onToggleTask, onDeleteTask }: TaskListProps) {
    return (
        <FlatList
            data={tasks}
            keyExtractor={task => task.id}
            contentContainerStyle={tasks.length === 0 ? styles.emptyContent : styles.listContent}
            renderItem={({ item }) => <TaskItem task={item} onToggleTask={onToggleTask} onDeleteTask={onDeleteTask} />}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            ListEmptyComponent={
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyTitle}>No tasks yet</Text>
                    <Text style={styles.emptySubtitle}>Add your first task to get started.</Text>
                </View>
            }
            showsVerticalScrollIndicator={false}
        />
    )
}

const styles = StyleSheet.create({
    listContent: {
        paddingBottom: 20,
        paddingTop: 4
    },
    separator: {
        height: 12
    },
    emptyContent: {
        flexGrow: 1,
        justifyContent: 'center'
    },
    emptyContainer: {
        alignItems: 'center',
        paddingHorizontal: 20,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: '#dbe7f5',
        backgroundColor: '#ffffff',
        paddingVertical: 28
    },
    emptyTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1e293b',
        marginBottom: 6
    },
    emptySubtitle: {
        fontSize: 14,
        color: '#64748b',
        textAlign: 'center'
    }
})
