import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardFooter,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useForm, Controller } from "react-hook-form"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
// import { useToast } from "@/components/ui/use-toast"
import { toast } from "sonner"

export function Form({ onAddTodo }) {
    // const { toast } = useToast()

    const {
        register,
        handleSubmit,
        reset,
        control,
        // watch,
        formState: { errors },
    } = useForm()

    const onSubmit = (data) => {
        console.log(data)
        onAddTodo(data)
          toast.success("Todo added successfully!")
        reset()
    }
    // console.log(watch("title"))

    return (
        <Card className="w-full max-w-sm mt-10">
            <CardContent>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="flex flex-col gap-6">
                        <div className="grid gap-2">
                            <Label htmlFor="title">Title</Label>
                            <Input
                                id="title"
                                type="text"
                                required
                                {...register("title", { required: true })}
                            />
                        </div>
                        <div className="grid gap-2">
                            <Controller
                                name="status"
                                control={control}
                                rules={{ required: true }}
                                render={({ field }) => (
                                    <Select
                                        onValueChange={field.onChange}
                                        defaultValue={field.value}
                                    >
                                        <SelectTrigger className="w-[180px]">
                                            <SelectValue placeholder="Select status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                <SelectLabel>Status</SelectLabel>
                                                <SelectItem value="done">Done</SelectItem>
                                                <SelectItem value="in progress">In progress</SelectItem>
                                                <SelectItem value="canceled">Canceled</SelectItem>
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                )}
                            />
                            {errors.status && <p>Status is required</p>}

                        </div>
                        <div className="grid gap-2">
                            <Controller
                                name="priority"
                                control={control}
                                rules={{ required: true }}
                                render={({ field }) => (
                                    <Select
                                        onValueChange={field.onChange}
                                        defaultValue={field.value}
                                    >
                                        <SelectTrigger className="w-[180px]">
                                            <SelectValue placeholder="Select priority" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                <SelectLabel>Priority</SelectLabel>
                                                <SelectItem value="high">High</SelectItem>
                                                <SelectItem value="medium">Medium</SelectItem>
                                                <SelectItem value="low">Low</SelectItem>
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                )}
                            />
                            {errors.priority && <p>Priority is required</p>}


                        </div>
                    </div>
                <Button  type="submit" className="w-full mt-10">
                    Add
                </Button>
                </form>
            </CardContent>
            <CardFooter className="flex-col gap-2">
            </CardFooter>
        </Card>
    )
}
