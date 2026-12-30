import type {Task} from "@/app/types/task";
interface TaskStatsProps {
    tasks: Task[];
}

export default function TaskStats({ tasks }: TaskStatsProps) {

    const total = tasks.length;

    const pending = tasks.filter(
        task => task.status === "Pending"
    ).length;

    const inProgress = tasks.filter(
        task => task.status === "In Progress"
    ).length;

    const completed = tasks.filter(
        task => task.status === "Completed"
    ).length;

    const stats = [
        {
            title: "Total Tasks",
            value: total,
            color: "bg-blue-100 text-blue-700"
        },
        {
            title: "Pending",
            value: pending,
            color: "bg-yellow-100 text-yellow-700"
        },
        {
            title: "In Progress",
            value: inProgress,
            color: "bg-purple-100 text-purple-700"
        },
        {
            title: "Completed",
            value: completed,
            color: "bg-green-100 text-green-700"
        }
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

            {stats.map((stat) => (

                <div
                    key={stat.title}
                    className="bg-white p-5 rounded-xl shadow-sm border border-gray-100"
                >
                    <p className="text-sm text-gray-500">
                        {stat.title}
                    </p>

                    <p className="text-3xl font-bold mt-2 text-gray-800">
                        {stat.value}
                    </p>

                    <span className={`inline-block mt-3 px-3 py-1 rounded-full text-xs font-medium ${stat.color}`}>
                        {stat.title}
                    </span>

                </div>

            ))}

        </div>
    );
}