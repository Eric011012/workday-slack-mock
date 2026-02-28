// src/workdayService.ts
export interface WorkdayEmployee {
  id: string;
  name: string;
  position: string;
  pto_balance: number; // 剩余年假
}

export const mockWorkdayData: WorkdayEmployee[] = [
  { id: "WD123", name: "张三", position: "软件工程师", pto_balance: 15 },
  { id: "WD456", name: "李四", position: "产品经理", pto_balance: 10 },
];

export const getEmployeeData = async (id: string) => {
  // 模拟 API 延迟
  return new Promise<WorkdayEmployee | undefined>((resolve) => {
    setTimeout(() => {
      resolve(mockWorkdayData.find(e => e.id === id));
    }, 500);
  });
};