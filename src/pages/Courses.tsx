import React, { useState, useEffect } from 'react';
import { 
  Table, 
  Button, 
  Space, 
  Tag, 
  Modal, 
  Form, 
  Input, 
  Select, 
  InputNumber, 
  message, 
  Typography,
  Card,
  Row,
  Col,
  Switch
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons';

const { Title } = Typography;
const { Option } = Select;

// Mock data for courses
const mockCourses = [
  {
    id: '1',
    title: 'Modern JavaScript - From Zero to Junior Specialist',
    category: 'Programming',
    level: 'Beginner',
    duration: 25,
    lessons: 45,
    students: 809,
    rating: 4.8,
    status: 'published',
    featured: true,
  },
  {
    id: '2',
    title: 'JavaScript Professional - Advanced Concepts',
    category: 'Programming',
    level: 'Advanced',
    duration: 35,
    lessons: 28,
    students: 234,
    rating: 4.9,
    status: 'published',
    featured: true,
  },
  {
    id: '3',
    title: 'UI/UX Design - Complete Guide',
    category: 'Design',
    level: 'Intermediate',
    duration: 40,
    lessons: 52,
    students: 567,
    rating: 4.7,
    status: 'draft',
    featured: false,
  },
  {
    id: '4',
    title: 'React Developer - From Beginner to Pro',
    category: 'Programming',
    level: 'Intermediate',
    duration: 45,
    lessons: 38,
    students: 445,
    rating: 4.8,
    status: 'published',
    featured: false,
  },
];

const Courses: React.FC = () => {
  const [courses, setCourses] = useState(mockCourses);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingCourse, setEditingCourse] = useState<any>(null);
  const [form] = Form.useForm();

  const handleAddCourse = () => {
    setEditingCourse(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditCourse = (course: any) => {
    setEditingCourse(course);
    form.setFieldsValue(course);
    setIsModalVisible(true);
  };

  const handleDeleteCourse = (id: string) => {
    Modal.confirm({
      title: 'Confirm Delete',
      content: 'Are you sure you want to delete this course?',
      onOk: () => {
        setCourses(courses.filter(course => course.id !== id));
        message.success('Course deleted successfully');
      },
    });
  };

  const handleModalOk = () => {
    form.validateFields().then(values => {
      if (editingCourse) {
        // Update existing course
        setCourses(courses.map(course => 
          course.id === editingCourse.id ? { ...values, id: editingCourse.id } : course
        ));
        message.success('Course updated successfully');
      } else {
        // Add new course
        const newCourse = { ...values, id: `${courses.length + 1}` };
        setCourses([...courses, newCourse]);
        message.success('Course added successfully');
      }
      setIsModalVisible(false);
    });
  };

  const handleModalCancel = () => {
    setIsModalVisible(false);
  };

  const columns = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
      sorter: (a: any, b: any) => a.title.localeCompare(b.title),
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
    },
    {
      title: 'Level',
      dataIndex: 'level',
      key: 'level',
      render: (level: string) => (
        <Tag color={
          level === 'Beginner' ? 'green' : 
          level === 'Intermediate' ? 'orange' : 'red'
        }>
          {level}
        </Tag>
      ),
    },
    {
      title: 'Duration (hours)',
      dataIndex: 'duration',
      key: 'duration',
      sorter: (a: any, b: any) => a.duration - b.duration,
    },
    {
      title: 'Lessons',
      dataIndex: 'lessons',
      key: 'lessons',
      sorter: (a: any, b: any) => a.lessons - b.lessons,
    },
    {
      title: 'Students',
      dataIndex: 'students',
      key: 'students',
      sorter: (a: any, b: any) => a.students - b.students,
    },
    {
      title: 'Rating',
      dataIndex: 'rating',
      key: 'rating',
      sorter: (a: any, b: any) => a.rating - b.rating,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'published' ? 'green' : 'volcano'}>
          {status}
        </Tag>
      ),
    },
    {
      title: 'Featured',
      dataIndex: 'featured',
      key: 'featured',
      render: (featured: boolean) => (
        <Switch checked={featured} disabled />
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: any) => (
        <Space size="middle">
          <Button 
            icon={<EyeOutlined />} 
            onClick={() => message.info('View course details')}
          />
          <Button 
            icon={<EditOutlined />} 
            onClick={() => handleEditCourse(record)}
          />
          <Button 
            icon={<DeleteOutlined />} 
            danger 
            onClick={() => handleDeleteCourse(record.id)}
          />
        </Space>
      ),
    },
  ];

  return (
    <div>
      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
        <Col>
          <Title level={2} style={{ margin: 0 }}>Courses Management</Title>
        </Col>
        <Col>
          <Button 
            type="primary" 
            icon={<PlusOutlined />} 
            onClick={handleAddCourse}
          >
            Add Course
          </Button>
        </Col>
      </Row>

      <Card>
        <Table 
          dataSource={courses} 
          columns={columns} 
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      </Card>

      <Modal
        title={editingCourse ? "Edit Course" : "Add New Course"}
        visible={isModalVisible}
        onOk={handleModalOk}
        onCancel={handleModalCancel}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="title"
            label="Course Title"
            rules={[{ required: true, message: 'Please input course title!' }]}
          >
            <Input />
          </Form.Item>
          
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="category"
                label="Category"
                rules={[{ required: true, message: 'Please select category!' }]}
              >
                <Select>
                  <Option value="Programming">Programming</Option>
                  <Option value="Design">Design</Option>
                  <Option value="Business">Business</Option>
                  <Option value="Languages">Languages</Option>
                </Select>
              </Form.Item>
            </Col>
            
            <Col span={12}>
              <Form.Item
                name="level"
                label="Level"
                rules={[{ required: true, message: 'Please select level!' }]}
              >
                <Select>
                  <Option value="Beginner">Beginner</Option>
                  <Option value="Intermediate">Intermediate</Option>
                  <Option value="Advanced">Advanced</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>
          
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="duration"
                label="Duration (hours)"
                rules={[{ required: true, message: 'Please input duration!' }]}
              >
                <InputNumber min={1} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            
            <Col span={12}>
              <Form.Item
                name="lessons"
                label="Number of Lessons"
                rules={[{ required: true, message: 'Please input number of lessons!' }]}
              >
                <InputNumber min={1} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>
          
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="status"
                label="Status"
                rules={[{ required: true, message: 'Please select status!' }]}
              >
                <Select>
                  <Option value="draft">Draft</Option>
                  <Option value="published">Published</Option>
                  <Option value="archived">Archived</Option>
                </Select>
              </Form.Item>
            </Col>
            
            <Col span={12}>
              <Form.Item
                name="featured"
                label="Featured Course"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
    </div>
  );
};

export default Courses;