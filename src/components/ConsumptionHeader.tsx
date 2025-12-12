import type { Consumption } from "@/types/consumption";

interface ConsumptionHeaderProps {
    dataSource: Consumption[];
}
const ConsumpionHeader: React.FC<ConsumptionHeaderProps> = ({ dataSource }) => {
    const total = dataSource.reduce((acc, cur) => acc + cur.amount, 0);

    return (
        <>
            <h1>消费总数</h1>
            <p>{total}</p>
        </>
    );
};

export default ConsumpionHeader;