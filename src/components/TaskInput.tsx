import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import { useState } from 'react'

interface TaskInputProps {
    onAddTask: (title: string) => boolean
}

export default function TaskInput({ onAddTask }: TaskInputProps) {
    const [title, setTitle] = useState('')
    const [isModalVisible, setIsModalVisible] = useState(false)

    const closeModal = () => {
        setIsModalVisible(false)
        setTitle('')
    }

    const handleAddTask = () => {
        const added = onAddTask(title)

        if (added) {
            closeModal()
            return
        }
    }

    const isSaveDisabled = title.trim().length === 0

    return (
        <View style={styles.container}>
            <Pressable
                style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}
                onPress={() => setIsModalVisible(true)}
            >
                <View style={styles.addIconWrap}>
                    <Text style={styles.addIconText}>+</Text>
                </View>
                <Text style={styles.addButtonText}>Add task</Text>
            </Pressable>

            <Modal transparent animationType='fade' visible={isModalVisible} onRequestClose={closeModal}>
                <View style={styles.backdrop}>
                    <View style={styles.modalCard}>
                        <View style={styles.modalHandle} />
                        <View style={styles.modalIconContainer}>
                            <Text style={styles.modalIcon}>+</Text>
                        </View>
                        <Text style={styles.modalTitle}>Add new task</Text>
                        <Text style={styles.modalSubtitle}>Write a brief description</Text>
                        <TextInput
                            value={title}
                            onChangeText={setTitle}
                            placeholder='Task description...'
                            placeholderTextColor='#94a3b8'
                            style={styles.input}
                            returnKeyType='done'
                            onSubmitEditing={handleAddTask}
                        />

                        <View style={styles.modalActions}>
                            <Pressable
                                style={({ pressed }) => [styles.cancelButton, pressed && styles.addButtonPressed]}
                                onPress={closeModal}
                            >
                                <Text style={styles.cancelButtonText}>Cancel</Text>
                            </Pressable>

                            <Pressable
                                style={({ pressed }) => [
                                    styles.saveButton,
                                    isSaveDisabled && styles.saveButtonDisabled,
                                    pressed && !isSaveDisabled && styles.addButtonPressed
                                ]}
                                onPress={handleAddTask}
                                disabled={isSaveDisabled}
                            >
                                <Text style={styles.saveButtonText}>Save</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 4
    },
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(2, 6, 23, 0.6)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20
    },
    modalCard: {
        width: '100%',
        maxWidth: 460,
        borderRadius: 24,
        backgroundColor: '#0f1f3d',
        padding: 20,
        borderWidth: 1,
        borderColor: '#334155'
    },
    modalHandle: {
        alignSelf: 'center',
        width: 36,
        height: 4,
        borderRadius: 999,
        backgroundColor: '#64748b',
        marginBottom: 16
    },
    modalIconContainer: {
        alignSelf: 'center',
        width: 62,
        height: 62,
        borderRadius: 31,
        borderWidth: 1,
        borderColor: '#22d3ee',
        backgroundColor: '#0b3a5b',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16
    },
    modalIcon: {
        fontSize: 30,
        color: '#67e8f9'
    },
    modalTitle: {
        fontSize: 32,
        fontWeight: '700',
        color: '#f8fafc',
        textAlign: 'center',
        marginBottom: 8
    },
    modalSubtitle: {
        color: '#a5b4fc',
        textAlign: 'center',
        fontSize: 16,
        marginBottom: 18
    },
    input: {
        borderWidth: 1,
        borderColor: '#334155',
        borderRadius: 14,
        paddingHorizontal: 14,
        paddingVertical: 12,
        backgroundColor: '#1e293b',
        marginBottom: 16,
        color: '#f8fafc'
    },
    addButton: {
        backgroundColor: '#14b8a6',
        borderRadius: 18,
        paddingHorizontal: 20,
        paddingVertical: 14,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        gap: 10,
        shadowColor: '#0f766e',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 14,
        elevation: 7,
        borderWidth: 1,
        borderColor: '#22d3ee'
    },
    addIconWrap: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#0f766e',
        alignItems: 'center',
        justifyContent: 'center'
    },
    addIconText: {
        color: '#ecfeff',
        fontSize: 18,
        fontWeight: '700'
    },
    addButtonPressed: {
        opacity: 0.9,
        transform: [{ scale: 0.99 }]
    },
    addButtonText: {
        color: '#e6fffb',
        fontWeight: '800',
        fontSize: 18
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
        borderColor: '#475569',
        backgroundColor: '#26354f',
        paddingHorizontal: 14,
        paddingVertical: 12,
        alignItems: 'center'
    },
    cancelButtonText: {
        color: '#e2e8f0',
        fontWeight: '700',
        fontSize: 17
    },
    saveButton: {
        flex: 1,
        borderRadius: 14,
        backgroundColor: '#14b8a6',
        paddingHorizontal: 14,
        paddingVertical: 12,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#22d3ee'
    },
    saveButtonDisabled: {
        backgroundColor: '#64748b',
        borderColor: '#64748b'
    },
    saveButtonText: {
        color: '#ffffff',
        fontWeight: '800',
        fontSize: 17
    }
})
