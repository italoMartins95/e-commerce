import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";

import { IoMdClose } from "react-icons/io";
import { PiPackage } from "react-icons/pi";
import { HiOutlineCurrencyDollar } from "react-icons/hi2";
import { MdOutlineCategory } from "react-icons/md";
import { LuImagePlus } from "react-icons/lu";

import { Input } from "../Input/Input";
import { SelectInput } from "../Select/Select";
import { Textarea } from "../Textarea/Textarea";
import { Button } from "../Button/Button";
import { CardImage } from "../CardImage/CardImage";

import { setBodyOverflow } from "../../utils/removeScroll";
import { TProductList } from "../../models/product";
import S3Service from "../../services/AWS/awsService";

import { TOption } from "../Select/types";
import { TProductModal } from "./types";
import "./ProductModal.scss";

export const ProductModal = (props: TProductModal) => {
  const photoInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedState, setSelectedState] = useState<TOption | null>(null);
  const [selectCategorys, setSelectCategorys] = useState<Array<TOption>>([]);

  const [imageLinks, setImageLinks] = useState<Array<string>>([]);
  const [loadingImage, setLoadingImage] = useState<boolean>(false);
  const [changeData, setChangeData] = useState<boolean>(false);
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isValid },
  } = useForm<TProductList>();

  const onSubmit = async (data: TProductList) => {
    data.media = imageLinks;
    data.category.id = Number(data.category.id);
    data.cost = Number(
      String(data.cost)
        .replace(",", ".")
        .replace(/[^\d.]/g, "")
    );
    props.returnProductData(data);
  };

  const handleChangeSelect = (selectedOption: TOption | null) => {
    if (selectedOption !== null) {
      setSelectedState(selectedOption);
      setValue("category.id", selectedOption.value);
      setValue("category.name", selectedOption.label);
      setChangeData(true);
    }
  };

  const handleFileClick = () => {
    photoInputRef?.current?.click();
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    if (event.target.files?.[0]) {
      setLoadingImage(true);

      const photoFile = event.target.files[0];

      const imageUrl = await S3Service.uploadImage(photoFile);

      setImageLinks([...imageLinks, imageUrl]);
      setChangeData(true);
      setLoadingImage(false);
    }
  };

  const removeImage = (url: string) => {
    const imageLinksFiltred: Array<string> = imageLinks.filter(
      (imageLink) => imageLink !== url
    );

    setImageLinks(imageLinksFiltred);
    setChangeData(true);
  };

  useEffect(() => {
    if (props.mode === "editing" && props.productEditing) {
      reset(props.productEditing);
      setImageLinks([...imageLinks, ...props.productEditing.media]);
      setSelectedState({
        label: props.productEditing.category.name,
        value: props.productEditing.category.id,
      });
    }

    setSelectCategorys(
      props.categorys.map((category) => ({
        label: category.name,
        value: String(category.id),
      }))
    );

    setBodyOverflow(true);

    return () => {
      setBodyOverflow(false);
    };
  }, []);

  return (
    <aside className="product-modal">
      <div className="product-modal-content">
        <form className="formRegister" onSubmit={handleSubmit(onSubmit)}>
          <fieldset className="row -header">
            <h1>{props.mode === "editing" ? "Cadastro" : "Novo cadastro"}</h1>
            <IoMdClose className="close" onClick={() => props.closeModal()} />
          </fieldset>
          <fieldset className="row">
            <div className="inputContent">
              <Input
                {...register("name", { required: "Nome é obrigatório" })}
                placeholder="Nome"
                children={<PiPackage />}
              />
              {errors.name && (
                <span className="dataInvalid">{errors.name.message}</span>
              )}
            </div>
            <div className="inputContent">
              <Input
                {...register("cost", { required: "Valor é obrigatório" })}
                placeholder="R$ 0,00"
                children={<HiOutlineCurrencyDollar />}
              />
              {errors.cost && (
                <span className="dataInvalid">{errors.cost.message}</span>
              )}
            </div>
          </fieldset>
          <fieldset className="row">
            <div className="inputContent">
              <SelectInput
                {...register("category.name", {
                  required: "Categoria obrigatória",
                })}
                placeholder="Categoria"
                children={<MdOutlineCategory />}
                selectedValue={selectedState}
                options={selectCategorys}
                onChange={handleChangeSelect}
              />
              {errors.category?.name && (
                <span className="dataInvalid">{errors.category.name.message}</span>
              )}
            </div>
          </fieldset>
          <fieldset className="row">
            <div className="inputContent">
              <Textarea
                {...register("description", {
                  required: "Descrição obrigatória",
                })}
                placeholder="Descrição do produto"
              />
              {errors.description && (
                <span className="dataInvalid">
                  {errors.description.message}
                </span>
              )}
            </div>
          </fieldset>
          <fieldset className="row images">
            <div className="header-images">
              <h1>Fotos do produto</h1>
              <LuImagePlus onClick={handleFileClick} />
              <input
                name="inputFile"
                className="inputFile"
                type="file"
                accept="image/png, image/jpeg"
                ref={photoInputRef}
                disabled={imageLinks.length >= 5}
                onChange={handleFileChange}
              />
            </div>
            <div className={`content ${loadingImage ? "loading" : ""}`}>
              {loadingImage && <div className="loader-image"></div>}
              {imageLinks.length == 0 && !loadingImage && (
                <h2>Insira pelo menos uma imagem do produto</h2>
              )}
              {imageLinks.length > 0 &&
                imageLinks.map((image, index) => (
                  <CardImage
                    key={index}
                    url={image}
                    deleteImage={removeImage}
                  />
                ))}
            </div>
          </fieldset>
          <fieldset className="row buttons">
            <Button
              text="Cancelar"
              variant="secondary"
              onClick={() => props.closeModal()}
            />
            <Button
              text="Confirmar"
              variant="primary"
              type="submit"
              disabled={!(imageLinks.length > 0 && (isValid || changeData))}
            />
          </fieldset>
        </form>
      </div>
    </aside>
  );
};
