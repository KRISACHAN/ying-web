import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    TextField,
    useMediaQuery,
} from '@mui/material';

interface DialogInterfaceProps {
    open: boolean;
    handleClose: () => void;
    handleSubmit: () => void | Promise<void>;
    loading: boolean;
    name: string;
    setName: (name: string) => void;
    submitLabel?: string;
    helperText?: string;
    submitOnEnter?: boolean;
}

export default function DialogInterface({
    open,
    handleClose,
    handleSubmit,
    loading,
    name,
    setName,
    submitLabel = '提交',
    helperText,
    submitOnEnter = true,
}: DialogInterfaceProps) {
    const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            fullWidth
            maxWidth="xs"
            transitionDuration={reduceMotion ? 0 : undefined}
            aria-labelledby="draw-name-title"
        >
            <form
                onSubmit={event => {
                    event.preventDefault();
                    if (submitOnEnter && !loading) void handleSubmit();
                }}
            >
                <DialogTitle id="draw-name-title">请输入你的名字</DialogTitle>
                <DialogContent>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="姓名"
                        fullWidth
                        helperText={helperText}
                        slotProps={{
                            formHelperText: {
                                sx: {
                                    mx: 0,
                                    mt: 1,
                                    typography: 'body2',
                                },
                            },
                        }}
                        value={name}
                        onChange={event => setName(event.target.value)}
                    />
                </DialogContent>
                <DialogActions sx={{ px: 3, pb: 3 }}>
                    <Button
                        type="button"
                        onClick={handleClose}
                        variant="outlined"
                    >
                        取消
                    </Button>
                    <Button
                        type={submitOnEnter ? 'submit' : 'button'}
                        onClick={submitOnEnter ? undefined : handleSubmit}
                        variant="contained"
                        disabled={loading}
                    >
                        {loading ? '提交中…' : submitLabel}
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
}
