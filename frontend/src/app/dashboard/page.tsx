"use client";

import { useEffect, useState } from "react";
import { Row, Col, Form, Input, Button, Card, Divider, Table } from "antd";
import { get } from "http";

const layout = { labelCol: { span: 8 }, wrapperCol: { span: 16 } };
const tailLayout = { wrapperCol: { offset: 8, span: 16 } };

export default function DashboardPage() {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [patientId, setPatientId] = useState("");
  const [type, setType] = useState("");
  const [diagnosisText, setDiagnosisText] = useState("");
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);

  const columns1 = [
    { title: "Patient ID", dataIndex: "col1", key: "col1" },
    { title: "Type", dataIndex: "col2", key: "col2" },
    { title: "Diagnosis Text", dataIndex: "col3", key: "col3" },
  ];

  const data1 = tasks.map((task, index) => ({
    key: task?._id,
    col1: task?.patientId,
    col2: task?.type,
    col3: task?.diagnosisText,
  }));

  const removeUser=async(userId:string)=>{
    const res = await fetch("/api/auth/removeUser", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ _id:userId }),
    });
    setUsers(users.filter((user) => user._id !== userId));
  }

  const columns2 = [
    { title: "Username", dataIndex: "col1", key: "col1" },
    { title: "Role", dataIndex: "col2", key: "col2" },
    { title: "Action", dataIndex: "col3", key: "col3" },
  ];

  const data2 = users.map((user, index) => ({
    key: user?._id,
    col1: user?.userName,
    col2: user?.role,
    col3: <Button onClick={() => removeUser(user._id)}>Remove</Button>,
  }));

  const registerPatient = async () => {
    const res = await fetch("/api/auth/register/patient", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userName, password }),
    });
  };

  const registerDoctor = async () => {
    const res = await fetch("/api/auth/register/doctor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userName, password }),
    });
  };

  const createScanTask = async () => {
    const res = await fetch("/api/dashboard/createScan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ patientId, type, diagnosisText }),
    });
  };

  const createDiagnosis = async () => {
    const res = await fetch("/api/dashboard/createScan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ patientId, type, diagnosisText }),
    });
  };

  const confirmDiagnosis = async () => {
    const res = await fetch("/api/dashboard/createScan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ patientId, type, diagnosisText }),
    });
  };

  const getAllTaks = async () => {
    const res = await fetch("/api/dashboard/getAllTasks", {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    const fetchTasks = async () => {
      const res = await fetch("/api/dashboard/getAllTasks");
      const data = await res.json();
      setTasks(data);
    };

    fetchTasks();
  }, []);

  useEffect(() => {
    const fetchUsers = async () => {
      const res = await fetch("/api/auth/getAllUsers");
      const data = await res.json();
      setUsers(data);
    };
    fetchUsers();
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <Row gutter={16}>
        <Col xs={24} md={12}>
          <Card title="Register patient">
            <Form {...layout} name="registerPatient" onFinish={registerPatient}>
              <Form.Item
                label="username"
                name="username"
                rules={[{ required: true, message: "Please input username" }]}
              >
                <Input
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                />
              </Form.Item>

              <Form.Item
                label="password"
                name="password"
                rules={[{ required: true, message: "Invalid password" }]}
              >
                <Input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Form.Item>

              <Form.Item {...tailLayout}>
                <Button type="primary" htmlType="submit">
                  Register patient
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>

        <Col xs={24} md={12}>
          <Card title="Register doctor">
            <Form {...layout} name="registerDoctor" onFinish={registerDoctor}>
              <Form.Item
                label="username"
                name="username"
                rules={[{ required: true, message: "Please input username" }]}
              >
                <Input
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                />
              </Form.Item>

              <Form.Item
                label="password"
                name="password"
                rules={[{ required: true, message: "Invalid password" }]}
              >
                <Input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Form.Item>

              <Form.Item {...tailLayout}>
                <Button type="primary" htmlType="submit">
                  Register doctor
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>

        <Col xs={24} md={12} style={{ marginTop: "20px" }}>
          <Card title="Form B">
            <Form {...layout} name="CreateTask">
              <Form.Item
                label="patientId"
                name="patientId"
                rules={[{ required: true }]}
              >
                <Input
                  value={patientId}
                  onChange={(e) => setPatientId(e.target.value)}
                />
              </Form.Item>

              <Form.Item label="type" name="type">
                <Input value={type} onChange={(e) => setType(e.target.value)} />
              </Form.Item>

              <Form.Item label="type" name="type">
                <Input
                  value={diagnosisText}
                  onChange={(e) => setDiagnosisText(e.target.value)}
                />
              </Form.Item>

              <Form.Item {...tailLayout}>
                <Button
                  type="primary"
                  htmlType="submit"
                  onSubmit={createScanTask}
                >
                  Create scan task
                </Button>
                <Button
                  type="primary"
                  htmlType="submit"
                  onSubmit={createDiagnosis}
                >
                  Create diagnosis task
                </Button>
                <Button
                  type="primary"
                  htmlType="submit"
                  onSubmit={confirmDiagnosis}
                >
                  Confirm diagnosis
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>
      </Row>
      <Divider />
      <Row gutter={16}>
        <Col xs={24} md={12}>
          <Table columns={columns1} dataSource={data1} rowKey={"_id"}/>
        </Col>
        <Col xs={24} md={12}>
          <Table columns={columns2} dataSource={data2} rowKey={"_id"}/>
        </Col>
      </Row>
    </div>
  );
}
