import { Form, Modal, InputNumber, Select, DatePicker, Input } from "antd";
import React, { useEffect } from "react";
import type { AddConsumptionFormValues, Consumption } from "../types/consumption";
import dayjs from "dayjs";

interface AddConsumptionModalProps {
    isOpen: boolean;
    handleClose: () => void;
    handleSave: () => void;
    editData: Consumption | null;
}
const AddConsumptionModal: React.FC<AddConsumptionModalProps> = ({ isOpen, handleSave, handleClose, editData }) => {
    const [form] = Form.useForm<AddConsumptionFormValues>();
    const onOk = () => {
        if (!form) return
        const localStorageData = localStorage.getItem('consumption')
        const localDataParse = JSON.parse(localStorageData || '[]')

        if (!editData) {
            localStorage.setItem("consumption", JSON.stringify([...localDataParse, { ...form.getFieldsValue(), id: Math.random() * 1000000 }]))
        } else {
            const newConsumptionList = localDataParse.map((item: AddConsumptionFormValues) => {
                if (item.id === editData.id) {
                    return { ...item, ...form.getFieldsValue() }
                }
                return item
            })
            localStorage.setItem("consumption", JSON.stringify(newConsumptionList))
        }
        handleSave()
    }

    useEffect(() => {
        if (isOpen && form) {
            if (editData) {
                form.setFieldsValue({
                    ...editData,
                    date: dayjs(editData.date)
                })
            } else {
                form.resetFields();
            }
        }
    }, [isOpen, form, editData]);
    return (
        <Modal
            title="新增一笔支出"
            open={isOpen}
            onOk={onOk}
            onCancel={handleClose}
            okText="保存"
            cancelText="取消"
        >

            <Form form={form}>
                <Form.Item<AddConsumptionFormValues>
                    label="金额"
                    name="amount"
                    rules={[{ required: true, message: '请输入金额' }]}
                >
                    <InputNumber prefix="￥" />
                </Form.Item>

                <Form.Item<AddConsumptionFormValues>
                    label="类别"
                    name="category"
                    rules={[{ required: true, message: '请选择类别' }]}
                >
                    <Select options={[
                        {
                            value: 'food',
                            label: '食物'
                        },
                        {
                            value: 'traffic',
                            label: '交通'
                        },
                        {
                            value: 'shopping',
                            label: '购物'
                        },
                        {
                            value: 'entertainment',
                            label: '娱乐'
                        },
                        {
                            value: 'other',
                            label: '其他'
                        }
                    ]}></Select>
                </Form.Item>

                <Form.Item<AddConsumptionFormValues>
                    label="日期"
                    name="date"
                    rules={[{ required: true, message: '请选择时间' }]}
                >
                    <DatePicker format={'YYYY-MM-DD'} />
                </Form.Item>

                <Form.Item<AddConsumptionFormValues>
                    label="备注"
                    name="remark"
                    rules={[{ message: '请输入备注' }]}
                >
                    <Input.TextArea />
                </Form.Item>
            </Form>

        </Modal>
    );
};

export default AddConsumptionModal;
