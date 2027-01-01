import { useMutation, useQueryClient } from "@tanstack/react-query";

// Deletes an item by id, then refreshes every list that is now outdated
export function useDelete(deleteItem: (id: number) => Promise<void>, outdatedLists: string[]) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteItem,
        onSuccess: () => {
            outdatedLists.forEach(list => queryClient.invalidateQueries({ queryKey: [list] }));
        },
    });
}
