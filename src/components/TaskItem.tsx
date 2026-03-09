import { Modal, Pressable, StyleSheet, Text, View } from 'react-native'
import { useState } from 'react'

import type { Task } from '../types'

interface TaskItemProps {
    task: Task
    onToggleTask: (id: string) => void
    onDeleteTask: (id: string) => void
}

export default function TaskItem({ task, onToggleTask, onDeleteTask }: TaskItemProps) {
    const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false)
    const statusLabel = task.completed ? 'closed' : 'open'

    return (
        <View style={[styles.row, task.completed ? styles.rowClosed : styles.rowOpen]}>
            <View style={styles.headerRow}>
                <View style={[styles.statusTag, task.completed ? styles.closedTag : styles.openTag]}>
                    <Text style={styles.statusTagText}>{statusLabel}</Text>
                </View>

                <Pressable
                    style={({ pressed }) => [styles.deleteButton, pressed && styles.pressed]}
                    onPress={() => setIsDeleteModalVisible(true)}
                >
                    <Text style={styles.deleteButtonText}>Delete</Text>
                </Pressable>
            </View>

            <Text style={[styles.taskTitle, task.completed && styles.completedTaskTitle]}>{task.title}</Text>
            <View style={styles.taskDivider} />

            <Pressable
                style={({ pressed }) => [
                    styles.toggleButton,
                    task.completed ? styles.toggleOpenButton : styles.toggleCloseButton,
                    pressed && styles.pressed
                ]}
                onPress={() => onToggleTask(task.id)}
            >
                <Text style={styles.toggleButtonText}>{task.completed ? 'Mark as open' : 'Mark as closed'}</Text>
            </Pressable>

            <Modal
                transparent
                animationType='fade'
                visible={isDeleteModalVisible}
                onRequestClose={() => setIsDeleteModalVisible(false)}
            >
                <View style={styles.backdrop}>
                    <View style={styles.modalCard}>
                        <View style={styles.dangerIconWrap}>
                            <Text style={styles.dangerIcon}>!</Text>
                        </View>
                        <Text style={styles.modalTitle}>Delete task?</Text>
                        <Text style={styles.modalBody}>This action cannot be undone.</Text>

                        <View style={styles.modalActions}>
                            <Pressable
                                style={({ pressed }) => [styles.cancelButton, pressed && styles.pressed]}
                                onPress={() => setIsDeleteModalVisible(false)}
                            >
                                <Text style={styles.cancelButtonText}>Cancel</Text>
                            </Pressable>

                            <Pressable
                                style={({ pressed }) => [styles.confirmDeleteButton, pressed && styles.pressed]}
                                onPress={() => {
                                    onDeleteTask(task.id)
                                    setIsDeleteModalVisible(false)
                                }}
                            >
                                <Text style={styles.confirmDeleteButtonText}>Delete</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    )
}

const styles = StyleSheet.create({
    row: {
        gap: 10,
        borderRadius: 22,
        padding: 14,
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.14,
        shadowRadius: 16,
        elevation: 6,
        borderWidth: 1
    },
    rowOpen: {
        backgroundColor: '#112544',
        borderColor: '#1f3b67'
    },
    rowClosed: {
        backgroundColor: '#f8fbff',
        borderColor: '#d8e2f0'
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    statusTag: {
        borderRadius: 999,
        paddingHorizontal: 10,
        paddingVertical: 4
    },
    openTag: {
        backgroundColor: '#0b74d0'
    },
    closedTag: {
        backgroundColor: '#0d9488'
    },
    statusTagText: {
        fontSize: 12,
        fontWeight: '700',
        textTransform: 'uppercase',
        color: '#f8fafc',
        letterSpacing: 0.4
    },
    toggleButton: {
        borderRadius: 14,
        paddingHorizontal: 12,
        paddingVertical: 10,
        alignItems: 'center',
        borderWidth: 1
    },
    toggleCloseButton: {
        backgroundColor: '#2f8cf2',
        borderColor: '#59a6f7'
    },
    toggleOpenButton: {
        backgroundColor: '#0d9488',
        borderColor: '#14b8a6'
    },
    toggleButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#f8fafc'
    },
    taskTitle: {
        fontSize: 24,
        color: '#f8fafc'
    },
    completedTaskTitle: {
        color: '#64748b',
        textDecorationLine: 'line-through'
    },
    taskDivider: {
        borderBottomWidth: 1,
        borderBottomColor: '#d2dded55'
    },
    deleteButton: {
        backgroundColor: '#ffffff',
        borderRadius: 14,
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderWidth: 1,
        borderColor: '#fee2e2'
    },
    deleteButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#ef4444'
    },
    pressed: {
        opacity: 0.8
    },
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(15, 23, 42, 0.45)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20
    },
    modalCard: {
        width: '100%',
        maxWidth: 460,
        borderRadius: 24,
        backgroundColor: '#ffffff',
        padding: 20,
        shadowColor: '#0f172a',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 16,
        elevation: 8
    },
    dangerIconWrap: {
        alignSelf: 'center',
        width: 72,
        height: 72,
        borderRadius: 36,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fee2e2',
        borderWidth: 1,
        borderColor: '#fecaca',
        marginBottom: 14
    },
    dangerIcon: {
        color: '#ef4444',
        fontSize: 32,
        fontWeight: '800'
    },
    modalTitle: {
        fontSize: 32,
        fontWeight: '700',
        color: '#0f172a',
        marginBottom: 10,
        textAlign: 'center'
    },
    modalBody: {
        fontSize: 18,
        color: '#334155',
        marginBottom: 18,
        textAlign: 'center'
    },
    modalActions: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 10
    },
    cancelButton: {
        flex: 1,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: '#cbd5e1',
        backgroundColor: '#f8fafc',
        paddingHorizontal: 14,
        paddingVertical: 12,
        alignItems: 'center'
    },
    cancelButtonText: {
        color: '#334155',
        fontWeight: '700',
        fontSize: 17
    },
    confirmDeleteButton: {
        flex: 1,
        borderRadius: 14,
        backgroundColor: '#ef4444',
        paddingHorizontal: 14,
        paddingVertical: 12,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#f87171'
    },
    confirmDeleteButtonText: {
        color: '#ffffff',
        fontWeight: '800',
        fontSize: 17
    }
})
