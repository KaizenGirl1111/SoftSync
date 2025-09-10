'use client'

import React, { useState } from 'react';
import { Layout, Card, Avatar, Typography, Tag, Button, Badge, Divider, Space } from 'antd';
import { 
  BellOutlined, 
  UserOutlined, 
  FileTextOutlined,
  MessageOutlined,
  PlusOutlined,
  CloseOutlined,
} from '@ant-design/icons';
import { 
  Bell, 
  Plus, 
  MessageCircle, 
  FileText, 
  User, 
  Building, 
  Calendar,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
  X
} from 'lucide-react';

const { Sider } = Layout;
const { Text, Title } = Typography;

interface ActivityFeedProps {
  collapsed: boolean;
}

const ActivityFeed: React.FC<ActivityFeedProps> = ({ collapsed }) => {
  const [activities, setActivities] = useState([
    {
      id: 1,
      type: 'reminder',
      title: 'Personal Reminder',
      message: 'Your own note here if you need to remember something, with reminder function.',
      time: '2h ago',
      icon: <Bell className="w-4 h-4" />,
      color: 'blue',
      priority: 'high',
      unread: true,
    },
    {
      id: 2,
      type: 'contact',
      title: 'New Contact',
      message: 'You have received a new contact from Stark Industries.',
      time: '3h ago',
      icon: <Building className="w-4 h-4" />,
      color: 'green',
      tags: ['New Note', 'New Reminder'],
      unread: true,
    },
    {
      id: 3,
      type: 'proposal',
      title: 'AI Proposal',
      message: 'SoftSyncAI has a new proposed action on Luther Corp',
      time: '4h ago',
      icon: <FileText className="w-4 h-4" />,
      color: 'purple',
      unread: true,
    },
    {
      id: 4,
      type: 'birthday',
      author: 'Clark Kent',
      title: 'Birthday Today',
      message: 'birthday today!',
      time: '5h ago',
      avatar: 'CK',
      icon: <Calendar className="w-4 h-4" />,
      color: 'orange',
      unread: false,
    },
    {
      id: 5,
      type: 'proposal',
      author: 'SoftSyncAI',
      title: 'New Proposal',
      message: 'has a new proposed action on S.H.I.E.L.D',
      time: '6h ago',
      avatar: 'SA',
      icon: <TrendingUp className="w-4 h-4" />,
      color: 'blue',
      unread: false,
    },
    {
      id: 6,
      type: 'message',
      title: 'Message Reply',
      message: 'You have received an answer on your message to Jessica Jones',
      time: '7h ago',
      icon: <MessageCircle className="w-4 h-4" />,
      color: 'green',
      unread: false,
    },
    {
      id: 7,
      type: 'reminder',
      title: 'Call Reminder',
      message: 'Remember to call Charles Xavier',
      time: '8h ago',
      icon: <Clock className="w-4 h-4" />,
      color: 'red',
      unread: false,
    },
    {
      id: 8,
      type: 'birthday',
      author: 'Lex Luthor',
      title: 'Birthday Today',
      message: 'birthday today!',
      time: '9h ago',
      avatar: 'LL',
      icon: <Calendar className="w-4 h-4" />,
      color: 'orange',
      unread: false,
    },
  ]);

  const unreadCount = activities.filter(activity => activity.unread).length;

  const markAsRead = (id: number) => {
    setActivities(prev => 
      prev.map(activity => 
        activity.id === id ? { ...activity, unread: false } : activity
      )
    );
  };

  const removeActivity = (id: number) => {
    setActivities(prev => prev.filter(activity => activity.id !== id));
  };

  if (collapsed) return null;

  return (
    <Sider 
      width={400} 
      theme="light" 
      className="border-l border-gray-200 bg-white overflow-hidden"
    >
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-purple-50">
          <div className="flex items-center justify-between mb-2">
            <Title level={4} className="mb-0 text-gray-900">
              Latest Activities
            </Title>
            <Badge count={unreadCount} className="ml-2" />
          </div>
          <Text className="text-gray-500 text-sm">
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              month: 'short', 
              day: 'numeric' 
            })}
          </Text>
        </div>

        {/* Activities List */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 space-y-3">
            {activities.map((activity) => (
              <Card
                key={activity.id}
                className={`border transition-all duration-200 hover:shadow-md rounded-xl ${
                  activity.unread 
                    ? 'border-blue-200 bg-blue-50/50 shadow-sm' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                bodyStyle={{ padding: '16px' }}
              >
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    {activity.avatar ? (
                      <Avatar size="small" className="bg-blue-500">
                        {activity.avatar}
                      </Avatar>
                    ) : (
                      <div className={`w-8 h-8 rounded-full bg-${activity.color}-100 flex items-center justify-center`}>
                        <div className={`text-${activity.color}-600`}>
                          {activity.icon}
                        </div>
                      </div>
                    )}
                    {activity.unread && (
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-1 ml-3"></div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <Text strong className="text-sm text-gray-900">
                        {activity.title}
                      </Text>
                      <div className="flex items-center space-x-1">
                        <Text className="text-xs text-gray-500">
                          {activity.time}
                        </Text>
                        {activity.unread && (
                          <Button
                            type="text"
                            size="small"
                            icon={<CheckCircle className="w-3 h-3" />}
                            onClick={() => markAsRead(activity.id)}
                            className="text-blue-500 hover:text-blue-600"
                          />
                        )}
                        <Button
                          type="text"
                          size="small"
                          icon={<X className="w-3 h-3" />}
                          onClick={() => removeActivity(activity.id)}
                          className="text-gray-400 hover:text-red-500"
                        />
                      </div>
                    </div>
                    
                    <div className="flex items-start space-x-1">
                      {activity.author && (
                        <Text strong className="text-sm text-gray-700">
                          {activity.author}
                        </Text>
                      )}
                      <Text className="text-sm text-gray-600 leading-relaxed">
                        {activity.message}
                      </Text>
                    </div>
                    
                    {activity.tags && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {activity.tags.map((tag, index) => (
                          <Tag 
                            key={index} 
                            size="small" 
                            color={index === 0 ? 'blue' : 'green'}
                            className="text-xs"
                          >
                            {tag}
                          </Tag>
                        ))}
                      </div>
                    )}

                    {activity.priority === 'high' && (
                      <div className="flex items-center space-x-1 mt-2">
                        <AlertCircle className="w-3 h-3 text-red-500" />
                        <Text className="text-xs text-red-600 font-medium">
                          High Priority
                        </Text>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
        
        {/* Footer */}
        <div className="p-4 border-t border-gray-100 bg-gray-50">
          <Button 
            type="link" 
            className="w-full text-center text-gray-600 hover:text-blue-600 font-medium"
          >
            View All Activities
          </Button>
        </div>
      </div>
    </Sider>
  );
};

export default ActivityFeed;