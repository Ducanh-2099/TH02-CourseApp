import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

type CourseCardProps = {
  id: number;
  title: string;
  body: string;
  onPress?: () => void;
};

export default function CourseCard({
  id,
  title,
  body,
  onPress,
}: CourseCardProps) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={styles.number}>BÀI VIẾT #{id}</Text>

      <Text style={styles.title}>{title}</Text>

      <Text style={styles.body} numberOfLines={3}>
        {body}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  number: {
    fontSize: 11,
    color: '#888888',
    marginBottom: 8,
    fontWeight: '600',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#171717',
    textTransform: 'capitalize',
  },
  body: {
    fontSize: 14,
    color: '#666666',
    marginTop: 8,
    lineHeight: 21,
  },
});
