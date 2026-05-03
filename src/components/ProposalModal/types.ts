import { TSalesList } from "../../models/sales"

export type TProposalModal = {
    sale: TSalesList;
    close: () => void;
}

export const handlePageStyle = `
    @media print {
     .proposal{
            position: relative;

            width: 1000px;
    
            background-color: white;
            border-radius: 2px;

            padding: 20px 40px;

            overflow: hidden;

            .actions{
                display: none;
            }

            p{
                text-align: justify;
            }
            
            .header-proporsal{
                position: relative;
    
                display: flex;
                align-items: center;
    
                height: 150px;
    
                .close{
                    position: absolute;
                    top: 20px;
                    right: -30px;
    
                    cursor: pointer;
                }
    
                .identification{
                    position: absolute;
                    right: 0px;
    
                    display: flex;
                    flex-direction: column;
    
                    font-weight: bold;
                }
            }

            .sub-header-proposal{
                display: flex;
                justify-content: space-between;
    
                margin-top: 20px;
    
                .client, .date{
                    display: flex;
                    flex-direction: column;
                    gap: 6px;
    
                    .title{
                        font-weight: bold;
                    }
                }
            }

            .body-proposal{
                height: 920px;

                padding: 20px 0;
    
                table{
                    width: 100%;
                    margin-top: 30px;
    
                    border-collapse: collapse;
                    
                    th{
                        height: 30px;
                        
                        background-color: #505050;
                        color: white;

                         -webkit-print-color-adjust: exact;
                        print-color-adjust: exact;
                        
                        font-weight: 500;
                    }

                    td{
                        height: 90px;
                        padding: 4px;
                        border: 1px solid #45454540;

                        &.center{
                            text-align: center;
                        }

                        &.description{
                            width: 260px;
                        }
                    }
    
                    .image-product{
                        display: flex;
                        justify-content: center;

                        .image-product-content{
                            width: 80px;
                            height: 80px;

                            background-color: #00000052;
                            border-radius: 6px;

                            img{
                                width: 100%;
                                height: 100%;

                                object-fit: contain;
                            }
                        }
                    }                                             
                }
    
                hr{
                    margin-top: 10px;
                }
    
                .totalAmount{
                    display: flex;
                    justify-content: flex-end;
                    
                    margin-top: 8px;
    
                    font-weight: bold;
                }
            }

            .footer-proposal{
                p{
                    text-align: justify;
                    margin-top: 10px;
                }

                .field{
                    margin: 4px 0;
                    
                    .title{
                        font-weight: bold;
                    }
    
                    &.peyment{
                        margin-bottom: 70px;
                    }
                }               
    
                hr{
                    margin: 10px 0;
                }
    
                .address{
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                }
            }
        }
    }
 `