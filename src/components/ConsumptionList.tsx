import type { Consumption } from "../types/consumption";
import { Button, Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import dayjs from "dayjs";

interface ConsumptionListProps {
    dataSource: Consumption[];
    refreshData: () => void;
    openModal: () => void;
    handleEdit: (data: Consumption) => void;
}

const ConsumptionList: React.FC<ConsumptionListProps> = ({ dataSource, refreshData, handleEdit }) => {
    const deleteConsumption = async (id: number) => {
        const localData = localStorage.getItem("consumption");
        if (localData) {
            const localDataParse = JSON.parse(localData);
            const newData = localDataParse.filter((item: Consumption) => item.id !== id);
            localStorage.setItem("consumption", JSON.stringify(newData));
            refreshData()
        }
    };

    const columns: ColumnsType<Consumption> = [
        {
            title: "日期",
            dataIndex: "date",
            key: "date",
            render: (text) => (
                <>
                    <span>{dayjs(text).format('YYYY-MM-DD')}</span>
                </>
            )
        },
        {
            title: "金额",
            dataIndex: "amount",
            key: "amount",
        },
        {
            title: "分类",
            dataIndex: "category",
            key: "category",
        },
        {
            title: "备注",
            dataIndex: "remark",
            key: "remark",
        },
        {
            title: '操作',
            dataIndex: 'action',
            key: 'action',
            render: (_, record) => {
                return (
                    <>
                        <Button onClick={() => handleEdit(record)}>编辑</Button>
                        <Button onClick={() => deleteConsumption(record.id)}>删除</Button>
                    </>
                )
            }
        }
    ]
    return (
        <>
            <Table dataSource={dataSource} columns={columns} rowKey="id" />
        </>
    )
}

export default ConsumptionList