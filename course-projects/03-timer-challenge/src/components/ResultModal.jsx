import { forwardRef, useImperativeHandle, useRef, useState, useId } from 'react';
import { createPortal, flushSync } from 'react-dom';

const ResultModal = forwardRef(function ResultModal(
    { targetTime, title },
    ref
) {
    const dialog = useRef(null);
    const titleId = useId();

    const [result, setResult] = useState(null);

    useImperativeHandle(ref, () => ({
        open(challengeResult) {
            flushSync(() => {
                setResult(challengeResult);
            });

            if (!dialog.current.open) {
                dialog.current.showModal();
            }
        },

        close() {
            if (dialog.current.open) {
                dialog.current.close();
            }
        },
    }));

    return createPortal(
        <dialog
            ref={dialog}
            className="result-modal"
            aria-labelledby={titleId}
        >
            {result && (
                <>
                    <div className="modal-header">
                        <span>CHALLENGE RESULT</span>
                        <span>{title.toUpperCase()}</span>
                    </div>

                    <div className="modal-content">
                        <p
                            className={`modal-status ${
                                result.lost
                                    ? 'modal-lost'
                                    : 'modal-success'
                            }`}
                        >
                            {result.lost
                                ? 'TIME EXPIRED'
                                : 'COMPLETED'}
                        </p>

                        <h2 id={titleId}>
                            {result.lost
                                ? 'Time is up!'
                                : 'Challenge completed!'}
                        </h2>

                        <div className="modal-score">
                            <span className="score-value">
                                {String(result.score).padStart(2, '0')}
                            </span>

                            <span className="score-max">
                                / 100
                            </span>
                        </div>

                        <div className="modal-details">
                            <div className="modal-detail">
                                <span>Target time</span>
                                <strong>
                                    {targetTime.toFixed(2)}s
                                </strong>
                            </div>

                            <div className="modal-detail">
                                <span>Time remaining</span>
                                <strong>
                                    {result.remainingTime.toFixed(3)}s
                                </strong>
                            </div>

                            <div className="modal-detail">
                                <span>Accuracy</span>
                                <strong>{result.score}%</strong>
                            </div>
                        </div>
                    </div>

                    <form
                        method="dialog"
                        className="modal-actions"
                    >
                        <button>Continue</button>
                    </form>
                </>
            )}
        </dialog>,
        document.getElementById('modal')
    );
});

export default ResultModal;