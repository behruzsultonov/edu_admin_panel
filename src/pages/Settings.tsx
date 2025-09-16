import React, { useState } from 'react';
import { 
  Card, 
  Form, 
  Input, 
  InputNumber, 
  Switch, 
  Button, 
  Typography, 
  Row, 
  Col, 
  message,
  Upload,
  Select
} from 'antd';
import { UploadOutlined, SaveOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;
const { Option } = Select;

const Settings: React.FC = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const onFinish = (values: any) => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      console.log('Settings saved:', values);
      setLoading(false);
      message.success('Settings saved successfully!');
    }, 1000);
  };

  const beforeUpload = (file: File) => {
    const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
    if (!isJpgOrPng) {
      message.error('You can only upload JPG/PNG file!');
    }
    const isLt2M = file.size / 1024 / 1024 < 2;
    if (!isLt2M) {
      message.error('Image must smaller than 2MB!');
    }
    return isJpgOrPng && isLt2M;
  };

  return (
    <div>
      <Title level={2} style={{ marginBottom: 24 }}>System Settings</Title>
      
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{
          siteName: 'EduPlatform',
          siteDescription: 'Learn new skills with our comprehensive online courses',
          defaultLanguage: 'ru',
          subscriptionTrialDays: 7,
          maxVideoUploadSize: 500,
          certificateEnabled: true,
          emailVerificationRequired: true,
          maintenanceMode: false,
        }}
      >
        <Row gutter={[24, 24]}>
          <Col span={12}>
            <Card title="General Settings">
              <Form.Item
                name="siteName"
                label="Site Name"
                rules={[{ required: true, message: 'Please input site name!' }]}
              >
                <Input />
              </Form.Item>
              
              <Form.Item
                name="siteDescription"
                label="Site Description"
              >
                <Input.TextArea rows={3} />
              </Form.Item>
              
              <Form.Item
                name="defaultLanguage"
                label="Default Language"
                rules={[{ required: true, message: 'Please select default language!' }]}
              >
                <Select>
                  <Option value="ru">Russian</Option>
                  <Option value="en">English</Option>
                  <Option value="tj">Tajik</Option>
                </Select>
              </Form.Item>
              
              <Form.Item
                name="logo"
                label="Site Logo"
              >
                <Upload
                  name="logo"
                  beforeUpload={beforeUpload}
                  maxCount={1}
                >
                  <Button icon={<UploadOutlined />}>Click to Upload</Button>
                </Upload>
              </Form.Item>
            </Card>
          </Col>
          
          <Col span={12}>
            <Card title="Subscription Settings">
              <Form.Item
                name="subscriptionTrialDays"
                label="Trial Period (days)"
                rules={[{ required: true, message: 'Please input trial period!' }]}
              >
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
              
              <Form.Item
                name="maxVideoUploadSize"
                label="Max Video Upload Size (MB)"
                rules={[{ required: true, message: 'Please input max video size!' }]}
              >
                <InputNumber min={1} style={{ width: '100%' }} />
              </Form.Item>
              
              <Form.Item
                name="certificateEnabled"
                label="Certificate Generation"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
              
              <Form.Item
                name="emailVerificationRequired"
                label="Email Verification Required"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
            </Card>
            
            <Card title="System Settings" style={{ marginTop: 24 }}>
              <Form.Item
                name="maintenanceMode"
                label="Maintenance Mode"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
              
              <Form.Item
                name="maintenanceMessage"
                label="Maintenance Message"
              >
                <Input.TextArea rows={3} placeholder="Message to display during maintenance" />
              </Form.Item>
              
              <Form.Item>
                <Button 
                  type="primary" 
                  htmlType="submit" 
                  icon={<SaveOutlined />}
                  loading={loading}
                  size="large"
                  style={{ width: '100%' }}
                >
                  Save Settings
                </Button>
              </Form.Item>
            </Card>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default Settings;