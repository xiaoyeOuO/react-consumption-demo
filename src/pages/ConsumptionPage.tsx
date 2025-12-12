import AddConsumptionModal from "@/components/AddConsumptionModal"
import ConsumptionList from "@/components/ConsumptionList"
import { Button } from "antd"
import { useState, useEffect, useCallback } from "react"
import type { Consumption } from "@/types/consumption"
import ConsumpionHeader from "@/components/ConsumptionHeader"
const fetchConsumption = (): Promise<Consumption[]> => {
    return new Promise(resolve => {
        setTimeout(() => {
            const response = localStorage.getItem("consumption")

            if (response) {
                const data = JSON.parse(response)
                resolve(Array.isArray(data) ? data : [])
            } else {
                resolve([])
            }
        }, 300)
    })
}
function ConsumptionPage() {
    const [isOpen, setIsOpen] = useState(false)

    const [editData, setEditData] = useState<Consumption | null>(null)

    const [dateSource, setDateSource] = useState<Consumption[]>(() => {
        const localData = localStorage.getItem("consumption")
        return localData ? JSON.parse(localData) : []
    })

    const refreshData = useCallback(() => {
        const loadData = async () => {
            const data = await fetchConsumption()
            setDateSource(data)
        }
        loadData()
    }, [])

    useEffect(() => {
        const loadData = async () => {
            const data = await fetchConsumption()
            setDateSource(data)
        }
        loadData()
    }, [])
    const openModal = () => {
        setEditData(null)
        setIsOpen(true)
    }

    const handleEdit = (data: Consumption) => {
        setEditData(data)
        setIsOpen(true)
    }

    const saveForm = () => {
        refreshData()
        setIsOpen(false)
    }
    return (
        <>
            <ConsumpionHeader dataSource={dateSource} />
            <Button onClick={openModal}>添加一笔支出</Button>
            <ConsumptionList dataSource={dateSource} refreshData={refreshData} openModal={openModal} handleEdit={handleEdit} />
            <AddConsumptionModal isOpen={isOpen} handleSave={() => saveForm()} handleClose={() => setIsOpen(false)} editData={editData} />
        </>
    )
}

export default ConsumptionPage