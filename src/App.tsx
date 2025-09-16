import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout, Menu, theme, Typography, Spin, Alert } from 'antd';
import {
  DashboardOutlined,
  BookOutlined,
  UserOutlined,
  FileTextOutlined,
  BarChartOutlined,
  SettingOutlined,
  LoginOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from '@ant-design/icons';
import './App.css';
import Dashboard from './pages/Dashboard';
import Courses from './pages/Courses';
import Users from './pages/Users';
import Lessons from './pages/Lessons';
import Quizzes from './pages/Quizzes';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import Login from './pages/Login';

const { Header, Sider, Content } = Layout;
const { Title } = Typography;

function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in (in a real app, this would check for a valid token)
  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    if (token) {
      setIsLoggedIn(true);
    }
    setLoading(false);
  }, []);

  const handleLogin = (token: string) => {
    localStorage.setItem('admin_token', token);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    setIsLoggedIn(false);
  };

  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Spin size="large" />
      </div>
    );
  }

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Router>
      <Layout style={{ minHeight: '100vh' }}>
        <Sider trigger={null} collapsible collapsed={collapsed}>
          <div className="demo-logo-vertical" />
          <div style={{ 
            height: 64, 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            color: 'white',
            fontSize: 18,
            fontWeight: 'bold',
            overflow: 'hidden',
            padding: '0 16px'
          }}>
            {collapsed ? 'Edu' : 'EduPlatform Admin'}
          </div>
          <Menu
            theme="dark"
            mode="inline"
            defaultSelectedKeys={['1']}
            items={[
              {
                key: '1',
                icon: <DashboardOutlined />,
                label: 'Dashboard',
                onClick: () => window.location.hash = '/dashboard'
              },
              {
                key: '2',
                icon: <BookOutlined />,
                label: 'Courses',
                onClick: () => window.location.hash = '/courses'
              },
              {
                key: '3',
                icon: <FileTextOutlined />,
                label: 'Lessons',
                onClick: () => window.location.hash = '/lessons'
              },
              {
                key: '4',
                icon: <FileTextOutlined />,
                label: 'Quizzes',
                onClick: () => window.location.hash = '/quizzes'
              },
              {
                key: '5',
                icon: <UserOutlined />,
                label: 'Users',
                onClick: () => window.location.hash = '/users'
              },
              {
                key: '6',
                icon: <BarChartOutlined />,
                label: 'Reports',
                onClick: () => window.location.hash = '/reports'
              },
              {
                key: '7',
                icon: <SettingOutlined />,
                label: 'Settings',
                onClick: () => window.location.hash = '/settings'
              },
              {
                key: '8',
                icon: <LoginOutlined />,
                label: 'Logout',
                onClick: handleLogout
              },
            ]}
          />
        </Sider>
        <Layout>
          <Header style={{ padding: 0, background: colorBgContainer }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <button
                type="button"
                onClick={() => setCollapsed(!collapsed)}
                style={{
                  padding: '0 24px',
                  fontSize: 18,
                  cursor: 'pointer',
                  background: 'transparent',
                  border: 'none',
                }}
              >
                {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              </button>
              <Title level={4} style={{ margin: 0, flex: 1 }}>
                Admin Dashboard
              </Title>
              <div style={{ padding: '0 24px' }}>
                <span>Admin User</span>
              </div>
            </div>
          </Header>
          <Content
            style={{
              margin: '24px 16px',
              padding: 24,
              minHeight: 280,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/lessons" element={<Lessons />} />
              <Route path="/quizzes" element={<Quizzes />} />
              <Route path="/users" element={<Users />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </Content>
        </Layout>
      </Layout>
    </Router>
  );
}

export default App;