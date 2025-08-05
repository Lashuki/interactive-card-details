import { useForm } from "react-hook-form"
import "./Card.css"
import { useEffect, useRef, useState } from "react"

const Card = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
        watch
    } = useForm()

    const watchedMonth = watch("cardMonth");
    const watchedYear = watch("cardYear");
    const watchedCVC = watch("cardCVC");



    const [cardNumber, setCardNumber] = useState("");
    const [formSubmitted, setFormSubmitted] = useState(false);

    const yearRef = useRef(null);
    const cvcRef = useRef(null);


    const formatCardNumber = (value) => {
        return value
            .replace(/\s/g, "")
            .replace(/(.{4})/g, "$1 ")
            .trim();
    };

    ////// Move next input
    useEffect(() => {
        if (watchedMonth?.length === 2) {
            yearRef.current?.focus();
        }
    }, [watchedMonth]);

    ////// Move next input
    useEffect(() => {
        if (watchedYear?.length === 2) {
            cvcRef.current?.focus();
        }
    }, [watchedYear]);



    const finished = () => {
        console.log("ფორმა წარმატებით შეივსო!");
        setFormSubmitted(true);
    };

    const onSubmit = (data) => {
        console.log(data);
        finished();
    };

    return (
        <div className='hero_div'>
            <div className="card">
                <div className="two_image">
                    <div className="front_image">
                        <div className="twho_circles">
                            <div className="circle_white"></div>
                            <div className="circle_inherit"></div>
                        </div>
                        <div className="card_text">
                            <p className="card_numb">
                                {cardNumber ? formatCardNumber(cardNumber) : "0000 0000 0000 0000"}
                            </p>
                            <div className="card_info">
                                <p>felicia leire</p>
                                <div className="date_cvc">
                                    <p className="for_month">{watchedMonth || "MM"}</p>
                                    <p>/</p>
                                    <p className="for_year">{watchedYear || "YY"}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="back_image">
                        <div className="black_line"></div>
                        <div className="cvc_div">
                            <p className="cvc_para">{watchedCVC || "000"}</p>
                        </div>
                    </div>
                </div>
                {!formSubmitted && (
                    <form onSubmit={handleSubmit(onSubmit)} className="main_form">
                        <div className="label_input">
                            <label>Cardholder Name</label>
                            <input
                                type="text"
                                placeholder="e.g. Jane Appleseed"
                                className="my_input"
                                maxLength={12}
                                {...register("cardholder", {
                                    required: "Name is required",
                                    minLength: { value: 5, message: "name must be at least 5 characters" },
                                    maxLength: { value: 12, message: "name must be at most 12 characters long" }
                                })}
                            />
                            {errors.cardholder && <span className="error_span">{errors.cardholder.message}</span>}
                        </div>

                        <div className="label_input">
                            <label>Card Number</label>
                            <input
                                type="text"
                                placeholder="e.g. 1234 5678 9123 0000"
                                className="my_input"
                                maxLength={16}
                                {...register("cardNumber", {
                                    minLength: { value: 16, message: "Card number must be 16 characters" },
                                    required: "Card number is required",
                                    pattern: { value: /^[0-9]+$/, message: "Only numbers are allowed" },
                                })}
                                onChange={(e) => setCardNumber(e.target.value)}
                            />
                            {errors.cardNumber && <span className="error_span">{errors.cardNumber.message}</span>}
                        </div>

                        <div className="label_input">
                            <div className="for_labels">
                                <label>Exp. Date (MM/YY)</label>
                                <label>CVC</label>
                            </div>
                            <div className="date_input">
                                <div className="label_input">
                                    <input
                                        maxLength={2}
                                        type="text"
                                        placeholder="MM"
                                        className="custom_imput"
                                        {...register("cardMonth", {
                                            required: "Can't be blank",
                                            minLength: { value: 2, message: "only 2 digits" },
                                            pattern: { value: /^[0-9]+$/, message: "Only numbers" }
                                        })}
                                    />
                                    {errors.cardMonth && <span className="error_span">{errors.cardMonth.message}</span>}
                                </div>

                                <div className="label_input">
                                    <input
                                        maxLength={2}
                                        type="text"
                                        placeholder="YY"
                                        className="custom_imput"
                                        {...register("cardYear", {
                                            required: "Can't be blank",
                                            minLength: { value: 2, message: "only 2 digits" },
                                            pattern: { value: /^[0-9]+$/, message: "Only numbers" }
                                        })}
                                        ref={(e) => {
                                            register("cardYear").ref(e);
                                            yearRef.current = e;
                                        }}
                                    />
                                    {errors.cardYear && <span className="error_span">{errors.cardYear.message}</span>}
                                </div>

                                <div className="label_input">
                                    <input
                                        maxLength={3}
                                        type="text"
                                        placeholder="e.g. 123"
                                        className="customcvc"
                                        {...register("cardCVC", {
                                            minLength: { value: 3, message: "CVC must be 3 characters" },
                                            required: "CVC is required",
                                            pattern: { value: /^[0-9]+$/, message: "Only numbers" },
                                            maxLength: { value: 3, message: "Wrong format, numbers only" }
                                        })}
                                        ref={(e) => {
                                            register("cardCVC").ref(e);
                                            cvcRef.current = e;
                                        }}
                                    />
                                    {errors.cardCVC && <span className="error_span">{errors.cardCVC.message}</span>}
                                </div>
                            </div>
                        </div>
                        <input className="btn" type="submit" />
                    </form>
                )}

                {formSubmitted && (
                    <div className="success_message">
                        <img src="/done.svg" alt="" />
                        <div className="success_text">
                            <h2>THANK YOU!</h2>
                            <p className="done_text">We’ve added your card details</p>
                        </div>
                        <button className="btn">Continue</button>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Card
