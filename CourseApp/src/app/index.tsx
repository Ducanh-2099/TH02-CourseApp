import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  StatusBar,
} from 'react-native';

import CourseCard from '../components/CourseCard';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

type Post = {
  id: number;
  userId: number;
  title: string;
  body: string;
};

export default function HomeScreen() {
  const [courses, setCourses] = useState<Post[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reload, setReload] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchCourses() {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Không thể kết nối đến máy chủ!');
        }

        const data: Post[] = await response.json();

        if (!Array.isArray(data)) {
          throw new Error('Dữ liệu không hợp lệ!');
        }

        setCourses(data);
        setLoading(false);

      } catch (err: any) {
        if (err.name === 'AbortError') return;

        setError(
          'Không thể tải dữ liệu. Vui lòng kiểm tra Internet!'
        );

        setLoading(false);
      }
    }

    fetchCourses();

    return () => {
      controller.abort();
    };
  }, [reload]);

  const filteredCourses = courses.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleReload = () => {
    setReload(prev => prev + 1);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.heading}>COURSE APP</Text>
        <Text style={styles.subtitle}>
          Danh sách học liệu trực tuyến
        </Text>
      </View>

      {/* SEARCH */}
      <TextInput
        style={styles.search}
        placeholder="Tìm kiếm học liệu..."
        value={search}
        onChangeText={setSearch}
      />

      {/* LOADING */}
      {loading && (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#000000" />
          <Text style={styles.message}>
            Đang tải dữ liệu...
          </Text>
        </View>
      )}

      {/* ERROR */}
      {!loading && error !== '' && (
        <View style={styles.center}>
          <Text style={styles.error}>{error}</Text>

          <TouchableOpacity
            style={styles.button}
            onPress={handleReload}
          >
            <Text style={styles.buttonText}>
              THỬ LẠI
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* SUCCESS */}
      {!loading && error === '' && (
        <>
          <View style={styles.resultHeader}>
            <Text style={styles.success}>
              TẢI DỮ LIỆU THÀNH CÔNG
            </Text>

            <Text style={styles.count}>
              {filteredCourses.length} kết quả
            </Text>
          </View>

          <FlatList
            data={filteredCourses}
            keyExtractor={item => item.id.toString()}
            renderItem={({ item }) => (
              <CourseCard
                id={item.id}
                title={item.title}
                body={item.body}
              />
            )}
            ListEmptyComponent={
              <Text style={styles.empty}>
                Không tìm thấy học liệu!
              </Text>
            }
            showsVerticalScrollIndicator={false}
          />

          <TouchableOpacity
            style={styles.button}
            onPress={handleReload}
          >
            <Text style={styles.buttonText}>
              ↻ TẢI LẠI DỮ LIỆU
            </Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 55,
  },
  header: {
    marginBottom: 20,
  },
  heading: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#000000',
  },
  subtitle: {
    fontSize: 14,
    color: '#777777',
    marginTop: 5,
  },
  search: {
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 10,
    padding: 14,
    fontSize: 15,
    marginBottom: 18,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  message: {
    marginTop: 15,
    color: '#666666',
  },
  error: {
    color: '#D32F2F',
    textAlign: 'center',
    fontSize: 15,
    marginBottom: 15,
  },
  success: {
    color: '#16803D',
    fontSize: 12,
    fontWeight: 'bold',
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  count: {
    color: '#777777',
    fontSize: 12,
  },
  empty: {
    textAlign: 'center',
    marginTop: 30,
    color: '#777777',
  },
  button: {
    backgroundColor: '#000000',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginVertical: 12,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
